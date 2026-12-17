import type { MenuItem } from './contentful';

/**
 * Culinary Pairing & Upsell Engine (Deterministic Server-Side Algorithm)
 *
 * Replaces static "always show 3 Chicken Wings" recommendations with
 * category-aware, flavor-aware, price-anchored complementary pairings:
 *   - 3 distinct complementary slots per dish category (e.g. Companion + Side + Drink/Dessert)
 *   - Keyword flavor affinity (e.g. spicy -> cooling salad/drink, burger/steak -> fries/onion rings, pasta -> garlic/salad/dessert)
 *   - Price-anchor scoring (favors low-friction add-ons at ~20%–75% of the main item's price)
 *   - Deterministic slug hash so sibling dishes in the same category get varied, fresh pairings without hydration/SSG jitter
 */

type CategorySlots = [string[], string[], string[]];

const PAIRING_MATRIX: Record<string, CategorySlots> = {
  Pizza: [['Chicken Wings', 'Appetizers'], ['Fresh Salads', 'Side Orders'], ['Drinks', 'Desserts']],
  'Gourmet Pizza': [['Chicken Wings', 'Appetizers'], ['Fresh Salads', 'Side Orders'], ['Drinks', 'Desserts']],
  'Sicilian Pizza': [['Chicken Wings', 'Appetizers'], ['Fresh Salads', 'Side Orders'], ['Drinks', 'Desserts']],
  'Chicken Wings': [['Side Orders', 'Appetizers'], ['Gourmet Pizza', 'Pizza'], ['Drinks', 'Desserts']],
  Cheesesteaks: [['Side Orders'], ['Appetizers', 'Fresh Salads'], ['Drinks', 'Desserts']],
  'Fresh Burgers': [['Side Orders'], ['Appetizers'], ['Drinks', 'Desserts']],
  'Subs + Grinders': [['Side Orders'], ['Soups', 'Appetizers'], ['Drinks', 'Desserts']],
  'Hot Sandwiches': [['Side Orders'], ['Soups', 'Appetizers'], ['Drinks', 'Desserts']],
  'Strombolis + Calzones': [['Fresh Salads', 'Appetizers'], ['Side Orders'], ['Drinks', 'Desserts']],
  Pasta: [['Fresh Salads', 'Soups'], ['Appetizers'], ['Desserts', 'Drinks']],
  'Complete Dinners': [['Fresh Salads', 'Soups'], ['Appetizers'], ['Desserts', 'Drinks']],
  Seafood: [['Fresh Salads', 'Side Orders'], ['Appetizers'], ['Drinks', 'Desserts']],
  'Latin Food': [['Latin Food'], ['Side Orders', 'Appetizers'], ['Drinks', 'Desserts']],
  Quesadillas: [['Latin Food', 'Appetizers'], ['Side Orders', 'Fresh Salads'], ['Drinks', 'Desserts']],
  'Fresh Salads': [['Soups', 'Hot Sandwiches'], ['Appetizers', 'Subs + Grinders'], ['Drinks', 'Desserts']],
  Soups: [['Hot Sandwiches', 'Subs + Grinders'], ['Fresh Salads'], ['Drinks', 'Desserts']],
  Breakfast: [['Breakfast'], ['Side Orders'], ['Drinks']],
  Appetizers: [['Gourmet Pizza', 'Pizza'], ['Chicken Wings', 'Cheesesteaks'], ['Drinks']],
  'Side Orders': [['Cheesesteaks', 'Fresh Burgers'], ['Gourmet Pizza', 'Chicken Wings'], ['Drinks']],
  Desserts: [['Drinks'], ['Gourmet Pizza', 'Pasta'], ['Appetizers']],
  Drinks: [['Gourmet Pizza', 'Pizza'], ['Cheesesteaks', 'Chicken Wings'], ['Desserts']],
};

const DEFAULT_SLOTS: CategorySlots = [
  ['Appetizers', 'Side Orders'],
  ['Fresh Salads', 'Chicken Wings'],
  ['Drinks', 'Desserts'],
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function parsePrice(price?: string): number {
  const n = parseFloat(String(price ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

function scoreCandidate(
  source: MenuItem,
  candidate: MenuItem,
  slotIndex: number,
  seed: number
): number {
  const srcText = `${source['Product Name']} ${source.Description ?? ''} ${source.Category}`.toLowerCase();
  const candText = `${candidate['Product Name']} ${candidate.Description ?? ''} ${candidate.Category}`.toLowerCase();

  let score = 10;

  // Prefer items that have a real local image
  const img = (candidate as { Image?: string; image?: string }).Image || (candidate as { Image?: string; image?: string }).image;
  if (img) score += 8;

  // Prefer featured items slightly
  if (String(candidate.Featured).toLowerCase() === 'true') score += 4;

  // Flavor & culinary affinity rules
  const srcSpicy = /buffalo|spicy|hot|habanero|jalapeno|jalapeño|diablo/.test(srcText);
  if (srcSpicy && /ranch|caesar|salad|soda|lemonade|tea|water|cheese|garlic|cannoli|cake/.test(candText)) {
    score += 7;
  }

  const srcHandheld = /cheesesteak|burger|sub|grinder|sandwich|wrap/.test(srcText);
  if (srcHandheld && /fries|onion ring|mozzarella stick|chips|cole slaw/.test(candText)) {
    score += 10;
  }

  const srcItalian = /pizza|pasta|calzone|stromboli|parm|alfredo|marinara|lasagna/.test(srcText);
  if (srcItalian && /garlic|caesar|garden|greek|mozzarella|tiramisu|cannoli|wings/.test(candText)) {
    score += 7;
  }

  const srcLatin = /pupusa|taco|burrito|empanada|quesadilla|latin|platan|yuca/.test(srcText);
  if (srcLatin && /pupusa|taco|empanada|yuca|platan|chicharron|horchata|soda|rice|beans/.test(candText)) {
    score += 8;
  }

  // Price-anchor scoring for add-on slots (slots 1 & 2 prefer affordable upsells)
  const srcPrice = parsePrice(source.Price);
  const candPrice = parsePrice(candidate.Price);
  if (srcPrice > 0 && candPrice > 0 && slotIndex >= 1) {
    const ratio = candPrice / srcPrice;
    if (ratio >= 0.15 && ratio <= 0.75) {
      score += 6;
    } else if (ratio > 1.25) {
      score -= 4;
    }
  }

  // Small deterministic tie-breaker per source item so different dishes surface varied pairings
  const itemHash = hashString(`${seed}:${candidate['Product Name']}`);
  score += (itemHash % 100) / 25; // +0.00 to +3.96

  return score;
}

export function getSmartPairings(
  sourceItem: MenuItem,
  allItems: MenuItem[],
  count = 3
): MenuItem[] {
  const slots = PAIRING_MATRIX[sourceItem.Category] ?? DEFAULT_SLOTS;
  const seed = hashString(`${sourceItem.Category}:${sourceItem.Slug || sourceItem['Product Name']}`);
  const picked: MenuItem[] = [];
  const usedNames = new Set<string>([sourceItem['Product Name'].toLowerCase()]);

  for (let slotIdx = 0; slotIdx < slots.length && picked.length < count; slotIdx++) {
    const targetCategories = slots[slotIdx];
    const pool = allItems.filter(
      (item) =>
        targetCategories.includes(item.Category) &&
        !usedNames.has(item['Product Name'].toLowerCase())
    );
    if (pool.length === 0) continue;

    pool.sort(
      (a, b) =>
        scoreCandidate(sourceItem, b, slotIdx, seed) -
        scoreCandidate(sourceItem, a, slotIdx, seed)
    );

    const winner = pool[0];
    if (winner) {
      picked.push(winner);
      usedNames.add(winner['Product Name'].toLowerCase());
    }
  }

  // Fallback fill if any category pool was empty
  if (picked.length < count) {
    const fallback = allItems
      .filter((item) => !usedNames.has(item['Product Name'].toLowerCase()))
      .sort((a, b) => scoreCandidate(sourceItem, b, 2, seed) - scoreCandidate(sourceItem, a, 2, seed));
    for (const item of fallback) {
      if (picked.length >= count) break;
      picked.push(item);
      usedNames.add(item['Product Name'].toLowerCase());
    }
  }

  return picked;
}
