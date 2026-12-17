// Sovrano mascot: roams the page, changes pose per section, reacts to the chat.
// No libraries. Images are expected in `base` (default /mascot/).
const TEXT = {
  en: { hi: "Welcome to Sovrano Kitchen! Ask me anything.", open: "Chat with the Sovrano assistant", hide: "Hide mascot" },
  es: { hi: "¡Bienvenido a Sovrano Kitchen! Pregúntame lo que quieras.", open: "Chatear con el asistente de Sovrano", hide: "Ocultar mascota" },
};
const MOODS = { thinking: "think", talking: "excited", error: "comfort", happy: "wink" };
const CSS = `
.svm{position:fixed;left:0;top:0;width:var(--w);z-index:40;pointer-events:none;transition:transform 1.4s cubic-bezier(.45,.05,.25,1)}
.svm-float{animation:svm-float 3.2s ease-in-out infinite}
.svm-btn{all:unset;display:block;cursor:pointer;pointer-events:auto;width:100%;height:calc(var(--w)*1.4)}
.svm-tickle .svm-btn img{animation:svm-giggle .18s linear infinite}
@keyframes svm-giggle{25%{transform:rotate(-5deg) scale(1.04,.95)}75%{transform:rotate(5deg) scale(.96,1.05)}}
.svm-btn{perspective:500px}
.svm-btn:focus-visible{outline:3px solid #E85D1A;border-radius:16px}
.svm-btn img{width:100%;height:100%;object-fit:contain;object-position:bottom;filter:drop-shadow(0 12px 10px rgba(0,0,0,.3));transform-origin:50% 100%}
.svm-btn img{transition:opacity .22s ease;animation:svm-breathe 3.6s ease-in-out infinite}
.svm-fade img{opacity:0}
.svm-talking .svm-btn img{animation:svm-talk .9s ease-in-out infinite}
.svm-bubble{position:absolute;bottom:100%;width:210px;padding:10px 14px;border-radius:14px;background:#FAF6F0;color:#2b2b22;border:2px solid #5B5E32;font:600 14px/1.35 system-ui,sans-serif;pointer-events:auto;box-shadow:0 8px 20px rgba(0,0,0,.18)}
.svm-bubble[hidden]{display:none}
.svm-langs{display:flex;gap:8px;margin-top:8px}
.svm-langs button{flex:1;padding:8px 0;border-radius:10px;border:2px solid #5B5E32;background:#fff;color:#5B5E32;font:700 14px system-ui;cursor:pointer}
.svm-langs button:hover,.svm-langs button:focus-visible{background:#E85D1A;border-color:#E85D1A;color:#fff}
.svm-right .svm-bubble{right:0}.svm-left .svm-bubble{left:0}
.svm-x{position:absolute;top:0;right:0;width:24px;height:24px;border-radius:50%;border:0;background:#5B5E32;color:#fff;cursor:pointer;pointer-events:auto;opacity:.75;font:14px/24px system-ui;padding:0}
@keyframes svm-float{50%{transform:translateY(-10px) rotate(1.5deg)}}
@keyframes svm-breathe{50%{transform:scale(1.015,1.025)}}
@keyframes svm-talk{50%{transform:scale(1.03,.96) rotate(-2deg)}}
@media (prefers-reduced-motion:reduce){.svm,.svm *{animation:none!important;transition:none!important}}`;

export function mountMascot({ base = "/mascot/", lang = "en", sections = [], onLang } = {}) {
  let saved = null;
  try { saved = localStorage.getItem("sovrano-lang"); } catch {}
  let t = TEXT[saved || lang] || TEXT.en;
  const style = document.createElement("style");
  style.textContent = CSS;
  const el = document.createElement("div");
  el.className = "svm svm-right";
  el.innerHTML = `<div class="svm-float"><div class="svm-bubble" role="status" hidden></div>
    <button class="svm-btn" type="button"><img alt=""></button><button class="svm-x" type="button">×</button></div>`;
  const [bubble, btn, x] = [".svm-bubble", ".svm-btn", ".svm-x"].map((s) => el.querySelector(s));
  const img = el.querySelector("img");
  btn.setAttribute("aria-label", t.open);
  x.setAttribute("aria-label", t.hide);
  ["welcome", "wink", "excited", "think", "comfort", "wave", "cheesesteak", "latin"]
    .forEach((n) => { new Image().src = `${base}${n}.webp`; });
  document.head.append(style);
  document.body.append(el);

  let pose = "", section = "welcome", mood = null, chatOpen = false, tickled = false, rubbed = 0, calm, bubbleTimer, fadeTimer, frame;
  const setPose = (name) => {
    if (name === pose) return;
    const first = !pose;
    pose = name;
    const swap = () => { img.src = `${base}${pose}.webp`; el.classList.remove("svm-fade"); };
    if (first) return swap();
    el.classList.add("svm-fade");
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(swap, 220);
  };
  const say = (text, ms = 6000) => {
    clearTimeout(bubbleTimer);
    bubble.textContent = text;
    bubble.hidden = false;
    bubbleTimer = setTimeout(() => { bubble.hidden = true; }, ms);
  };

  const move = () => {
    frame = 0;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const mobile = vw < 768;
    const w = mobile ? 84 : 150, h = w * 1.4, gap = mobile ? 8 : 24;
    el.style.setProperty("--w", `${w}px`);
    // which section is in the middle of the screen
    let index = 0;
    section = "welcome";
    sections.forEach((s, i) => {
      const node = document.querySelector(s.selector);
      if (node && node.getBoundingClientRect().top < vh * 0.55) { section = s.pose; index = i + 1; }
    });
    // switch sides between sections on desktop; stay right on phones and while chatting
    const left = !mobile && !chatOpen && index % 2 === 1;
    const max = document.documentElement.scrollHeight - vh;
    const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    const low = vh - h - gap, high = Math.min(low, vh * 0.4);
    let px = left ? gap : vw - w - gap;
    let py = high + (low - high) * progress;
    if (chatOpen) { px = mobile ? vw - w - gap : Math.max(gap, vw - w - 440); py = mobile ? 8 : low; }
    el.classList.toggle("svm-left", left);
    el.classList.toggle("svm-right", !left);
    el.style.transform = `translate(${px}px,${py}px)`;
    setPose(tickled ? "excited" : mood ? MOODS[mood] : section);
  };
  const queue = () => { frame ||= requestAnimationFrame(move); };

  // Rubbing over the mascot (mouse or finger) tickles it; it also leans toward the pointer.
  const tickle = () => {
    clearTimeout(calm);
    calm = setTimeout(() => { tickled = false; rubbed = 0; el.classList.remove("svm-tickle"); move(); }, 1300);
    if (tickled) return;
    tickled = true;
    el.classList.add("svm-tickle");
    move();
    say("Hehehe! 😄", 1300);
  };
  btn.style.touchAction = "none";
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    img.style.rotate = `y ${dx * 30}deg`;
    rubbed += Math.abs(e.movementX) + Math.abs(e.movementY);
    if (rubbed > 120 || tickled) tickle();
  });
  btn.addEventListener("pointerleave", () => { img.style.rotate = ""; rubbed = 0; });

  // The chat tells the mascot what is happening through these two events.
  const onMood = (e) => {
    mood = MOODS[e.detail] ? e.detail : null;
    el.classList.toggle("svm-talking", mood === "talking");
    move();
  };
  const onChat = (e) => { chatOpen = !!e.detail; bubble.hidden = true; move(); };

  btn.onclick = () => window.dispatchEvent(new CustomEvent("sovrano:open-chat"));
  x.onclick = () => destroy();
  window.addEventListener("sovrano:mood", onMood);
  window.addEventListener("sovrano:chat", onChat);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  const choose = (code) => {
    try { localStorage.setItem("sovrano-lang", code); } catch {}
    t = TEXT[code];
    btn.setAttribute("aria-label", t.open);
    x.setAttribute("aria-label", t.hide);
    say(t.hi);
    setPose("wave");
    window.dispatchEvent(new CustomEvent("sovrano:lang", { detail: code }));
    onLang?.(code);
  };
  const ask = () => {
    bubble.innerHTML = `<div>Welcome! · ¡Bienvenido!</div><div class="svm-langs"><button type="button" data-l="en">English</button><button type="button" data-l="es">Español</button></div>`;
    bubble.hidden = false;
    bubble.querySelectorAll("button").forEach((b) => { b.onclick = () => choose(b.dataset.l); });
  };

  move();
  const hello = setTimeout(() => (saved ? say(t.hi) : ask()), 900);

  function destroy() {
    clearTimeout(hello); clearTimeout(bubbleTimer); cancelAnimationFrame(frame);
    window.removeEventListener("sovrano:mood", onMood);
    window.removeEventListener("sovrano:chat", onChat);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    el.remove(); style.remove();
  }
  return destroy;
}
