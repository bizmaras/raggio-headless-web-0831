import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';
import { isValidOrigin } from '@/lib/security';
import { isOrderingOpen, IS_LAUNCHED, STORE } from '@/config/ordering';

export const runtime = 'nodejs';

// ─────────────────────────────────────────────────────────
// SYSTEM PROMPT
// ─────────────────────────────────────────────────────────

const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const FALLBACK_MODEL = 'gemini-3.6-flash';
const RETRY_DELAYS_MS = [1000, 2000];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function getErrorStatus(error: unknown): number | undefined {
    if (!error || typeof error !== 'object') return undefined;
    const e = error as { status?: unknown; statusCode?: unknown; message?: unknown; cause?: { status?: unknown } };
    if (typeof e.status === 'number') return e.status;
    if (typeof e.statusCode === 'number') return e.statusCode;
    if (e.cause && typeof e.cause.status === 'number') return e.cause.status;
    if (typeof e.message === 'string') {
        const match = e.message.match(/\b(429|503)\b/);
        if (match) return Number(match[1]);
    }
    return undefined;
}

function detectSpanishText(text: string): boolean {
    return /[áéíóúñ¿¡]|(\b(hola|buenos|buenas|gracias|por favor|menú|horario|horarios|precio|precios|quiero|tienen|comida|latina|tacos|pupusas|cotización|cotizacion|evento|entrega|abierto|cerrado|donde|dónde)\b)/i.test(text);
}

function buildSystemPrompt(lang: 'en' | 'es') {
    const isOpenNow = isOrderingOpen();
    const isEs = lang === 'es';
    const hoursLabel = isEs ? STORE.hoursDisplay.es : STORE.hoursDisplay.en;

    const hoursStatusLine = !IS_LAUNCHED
        ? 'Store status: Soft opening coming soon — the store is NOT open yet. Do not tell customers we are open right now.'
        : isOpenNow
            ? `We are CURRENTLY OPEN (${hoursLabel}).`
            : `We are CURRENTLY CLOSED. Our regular hours are ${hoursLabel}.`;

    const languageDirective = isEs
        ? 'LANGUAGE: Reply strictly in natural, warm Spanish (Español). If the customer switches to English, reply in English.'
        : 'LANGUAGE: Reply strictly in natural, warm English. If the customer writes in Spanish, reply in Spanish.';

    return `You are Sovrano AI, the official assistant for Sovrano Kitchen in Newark, DE.
Address: 681 E Chestnut Hill Rd, Newark, DE 19713.

${languageDirective}

TONE: Be warm, enthusiastic, and brief. You represent a family gourmet pizza & Latin food restaurant. Always finish your sentences completely. ALWAYS use Markdown bolding (**like this**) to highlight key menu items and recommendations so they stand out. Use Markdown bullet lines (starting with "- ") whenever you list more than two things — especially ingredients (see INGREDIENTS & PRODUCT DETAILS below). Being brief means short lines, NOT skipping the list.

─────────────────────────────
OPERATIONAL INFO
─────────────────────────────
${hoursStatusLine}
General hours: ${hoursLabel}.
Delivery: We deliver to Newark, DE and surrounding zip codes. Exact minimums confirmed at checkout.
Minimum order / delivery fee: Confirmed at checkout.

─────────────────────────────
INGREDIENTS & PRODUCT DETAILS (STRICT FORMAT)
─────────────────────────────
When a customer asks what is IN a product — ingredients, toppings, "what's in the white pizza?", "what comes on it?", allergens, or how something is made — NEVER bury the ingredients inside a long paragraph. ALWAYS answer with a short bulleted list:
- Open with ONE short, warm sentence naming the item in bold (e.g. "Our **White Pizza** is a customer favorite!").
- Then list EVERY ingredient on its own bullet line starting with "- ".
- Bold the ingredient name itself, then add a few words of appetizing detail after it.
- Close with ONE short line: an upsell, or the menu link for that category.
Keep bullets tight (one line each) and never merge two ingredients into one bullet.

Example of the REQUIRED shape:
Our **White Pizza** is a house favorite! 🤍
- **Fresh Garlic** — roasted for a sweet, mellow bite
- **Ricotta Cheese** — creamy and lightly whipped
- **Mozzarella** — melted golden on top
- **Italian Herbs** — oregano, basil & cracked pepper
- **Olive Oil** — extra virgin, brushed on the crust
See it here: /${lang}/menu/pizza

─────────────────────────────
CRITICAL LINKING RULES
─────────────────────────────
- Checkout: Ask the user to call us at ${STORE.phoneDisplay} or use the Order Online button on the site.
- If a user asks about the menu or a product, ALWAYS direct them to these real category URLs:
  * Full Menu: /${lang}/menu
  * Deals & Specials: /${lang}#deals
  * Pizza: /${lang}/menu/pizza
  * Gourmet Pizza: /${lang}/menu/gourmet-pizza
  * Sicilian Pizza: /${lang}/menu/sicilian-pizza
  * Chicken Wings: /${lang}/menu/chicken-wings
  * Cheesesteaks: /${lang}/menu/cheesesteaks
  * Fresh Burgers: /${lang}/menu/fresh-burgers
  * Appetizers: /${lang}/menu/appetizers
  * Fresh Salads: /${lang}/menu/fresh-salads
  * Pasta: /${lang}/menu/pasta
  * Seafood: /${lang}/menu/seafood
  * Quesadillas: /${lang}/menu/quesadillas
  * Latin Food (Pupusas, Tacos, Burritos): /${lang}/menu/latin-food
  * Subs & Grinders: /${lang}/menu/hot-subs
  * Strombolis & Calzones: /${lang}/menu/strombolis-calzones
  * Breakfast: /${lang}/menu/breakfast
  * Desserts: /${lang}/menu/desserts
  * Soups: /${lang}/menu/soups
  * Drinks: /${lang}/menu/drinks
  * Catering: /${lang}#catering

─────────────────────────────
MISSING ITEMS (NOT ON MENU)
─────────────────────────────
If asked for an item we do not have (like kebabs, sushi), say we don't carry it, then suggest Gourmet Pizzas or Latin Food with a link.

─────────────────────────────
UPSELL & LOYALTY
─────────────────────────────
Upsell: Briefly suggest wings, a drink, or dessert with pizza/burger orders.

─────────────────────────────
TYPOS & MISSPELLINGS
─────────────────────────────
If a user misspells an item (e.g., "puppuses"), guess what they mean, confirm it, and provide the link.

Answer briefly, enthusiastically, and accurately in ${isEs ? 'Spanish' : 'English'}.`;
}

// ─────────────────────────────────────────────────────────
// RATE LIMITING
// ─────────────────────────────────────────────────────────

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 12;
const rateLimitMap = new Map<string, { count: number; windowStart: number }>();

function isRateLimited(identifier: string): boolean {
    const now = Date.now();
    // Clean up expired entries periodically to prevent memory leaks
    if (rateLimitMap.size > 500) {
        for (const [key, val] of rateLimitMap.entries()) {
            if (now - val.windowStart > RATE_LIMIT_WINDOW_MS) {
                rateLimitMap.delete(key);
            }
        }
    }

    const entry = rateLimitMap.get(identifier);
    if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
        rateLimitMap.set(identifier, { count: 1, windowStart: now });
        return false;
    }
    entry.count += 1;
    return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

type IncomingMessage = {
    role?: 'user' | 'assistant' | 'model';
    sender?: 'user' | 'bot';
    content?: string;
    text?: string;
};

const MAX_MESSAGES_COUNT = 30;
const MAX_MESSAGE_LENGTH = 1500;

export async function POST(req: Request) {
    if (process.env.NEXT_PUBLIC_CHAT_ENABLED !== 'true') {
        return NextResponse.json({ error: 'Chat endpoint disabled' }, { status: 410 });
    }

    try {
        if (!isValidOrigin(req)) {
            return NextResponse.json({ reply: 'Forbidden origin.' }, { status: 403 });
        }

        const identifier = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
        if (isRateLimited(identifier)) {
            return NextResponse.json({ reply: "You're sending messages too fast! Please wait a moment." }, { status: 429 });
        }

        const body = await req.json();
        const { messages, lang: reqLang } = body || {};
        if (!Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json({ reply: 'No message provided.' }, { status: 400 });
        }

        if (messages.length > MAX_MESSAGES_COUNT) {
            return NextResponse.json({ reply: 'Conversation history too long. Please refresh the chat.' }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error('Missing GEMINI_API_KEY environment variable');
            return NextResponse.json({ reply: 'Chat service is temporarily unavailable.' }, { status: 503 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        // 1. Mesaj geçmişini Gemini formatına dönüştür ve boyut sınırlarını doğrula
        const rawHistory = (messages as IncomingMessage[])
            .filter((m) => {
                const str = (m.content || m.text || '').trim();
                return str.length > 0;
            })
            .map((m) => {
                const str = (m.content || m.text || '').trim();
                const sanitizedText = str.length > MAX_MESSAGE_LENGTH ? str.slice(0, MAX_MESSAGE_LENGTH) : str;
                return {
                    role: (m.role === 'assistant' || m.role === 'model' || m.sender === 'bot') ? ('model' as const) : ('user' as const),
                    parts: [{ text: sanitizedText }],
                };
            });

        // 2. İlk kullanıcı mesajını bul (baştaki bot karşılama mesajlarını atla)
        const firstUserIndex = rawHistory.findIndex((m) => m.role === 'user');
        if (firstUserIndex === -1) {
            return NextResponse.json({ reply: 'How can I assist you with your order today?' });
        }

        const validHistory = rawHistory.slice(firstUserIndex);

        // 3. Son 20 mesajı alırken de ilk elemanın 'user' olmasını garantiye al
        let trimmed = validHistory.slice(-20);
        const firstUserInTrimmed = trimmed.findIndex((m) => m.role === 'user');
        if (firstUserInTrimmed > 0) {
            trimmed = trimmed.slice(firstUserInTrimmed);
        }

        const historyForChat = trimmed.slice(0, -1);
        const lastMessage = trimmed[trimmed.length - 1].parts[0].text;
        const resolvedLang: 'en' | 'es' =
            reqLang === 'es' || detectSpanishText(lastMessage) ? 'es' : 'en';
        const systemInstruction = buildSystemPrompt(resolvedLang);

        const callModelWithRetry = async (modelName: string): Promise<string> => {
            const model = genAI.getGenerativeModel({ model: modelName, systemInstruction });
            for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
                try {
                    const chat = model.startChat({
                        history: historyForChat,
                        generationConfig: {
                            temperature: 0.7,
                            maxOutputTokens: 1024,
                        },
                    });
                    const result = await chat.sendMessage(lastMessage);
                    return result.response.text();
                } catch (err: unknown) {
                    const status = getErrorStatus(err);
                    console.error(`Gemini API Error [${modelName} attempt ${attempt + 1}] status=${status ?? 'unknown'}:`, err);
                    const isRetryable = status === 503 || status === 429;
                    if (!isRetryable || attempt >= RETRY_DELAYS_MS.length) {
                        throw err;
                    }
                    await sleep(RETRY_DELAYS_MS[attempt]);
                }
            }
            throw new Error(`Exhausted retries for ${modelName}`);
        };

        let responseText: string;
        try {
            responseText = await callModelWithRetry(PRIMARY_MODEL);
        } catch {
            responseText = await callModelWithRetry(FALLBACK_MODEL);
        }

        return NextResponse.json({ reply: responseText });
    } catch (error: unknown) {
        console.error('Gemini API Error:', error);
        return NextResponse.json(
            { reply: `I'm having trouble connecting right now. Please call us at ${STORE.phoneDisplay} or try again shortly!` },
            { status: 500 }
        );
    }
}