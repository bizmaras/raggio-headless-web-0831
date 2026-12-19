'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

type SpriteKey =
  | 'welcome'
  | 'wink'
  | 'excited'
  | 'think'
  | 'comfort'
  | 'wave'
  | 'cheesesteak'
  | 'latin';

type AnimMode = 'idle' | 'spin' | 'snap' | 'bored' | 'giggle';

const SPRITES: Record<SpriteKey, string> = {
  welcome: '/mascot/welcome.webp',
  wink: '/mascot/wink.webp',
  excited: '/mascot/excited.webp',
  think: '/mascot/think.webp',
  comfort: '/mascot/comfort.webp',
  wave: '/mascot/wave.webp',
  cheesesteak: '/mascot/cheesesteak.webp',
  latin: '/mascot/latin.webp',
};

const HIDDEN_STORAGE_KEY = 'sovrano_mascot_hidden';
const SOUND_STORAGE_KEY = 'sovrano_mascot_sound';

const IDLE_ACTIONS: Array<{
  sprite: SpriteKey;
  anim: AnimMode;
  particle: string;
  sound?: 'snap';
  msg: string;
}> = [
  {
    sprite: 'think',
    anim: 'bored',
    particle: '💭',
    msg: 'Hmm… craving stone-baked pizza yet? 🍕',
  },
  {
    sprite: 'wink',
    anim: 'snap',
    particle: '✨',
    sound: 'snap',
    msg: 'Fresh Pupusas & Tacos are cooking daily! ✨',
  },
  {
    sprite: 'wave',
    anim: 'snap',
    particle: '👋',
    msg: 'Hey! Tap me to ask about our menu or specials.',
  },
  {
    sprite: 'cheesesteak',
    anim: 'spin',
    particle: '🔥',
    msg: 'Hot Philly Cheesesteaks or event catering?',
  },
  {
    sprite: 'latin',
    anim: 'snap',
    particle: '🌮',
    sound: 'snap',
    msg: 'Ask me in English or Español anytime! 🌮',
  },
];

declare global {
  interface Window {
    __sovranoMascotActive?: boolean;
    __sovranoPendingOpenChat?: boolean;
  }
}

export default function SovranoMascot({ lang = 'en' }: { lang?: string }) {
  const isEs = lang === 'es';
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [sprite, setSprite] = useState<SpriteKey>('welcome');
  const [anim, setAnim] = useState<AnimMode>('spin');
  const [animKey, setAnimKey] = useState(0);
  const [bubbleMsg, setBubbleMsg] = useState<string | null>(
    isEs
      ? "👋 ¡Hola! Tócame para chatear — escribe en Español o English y te respondo en tu idioma."
      : "👋 Hi! Tap me to chat — write in English or Español and I'll reply in your language!"
  );
  const [particle, setParticle] = useState<{ emoji: string; key: number } | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [alignLeft, setAlignLeft] = useState(false);
  const [customPos, setCustomPos] = useState<{ left: number; top: number } | null>(null);
  const [scrollLift, setScrollLift] = useState(0);

  const dockRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const isDraggingRef = useRef(false);
  const movedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, left: 0, top: 0 });
  const rubbedRef = useRef(0);
  const isTickledRef = useRef(false);
  const tickleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastInteractRef = useRef<number>(0);
  const idleStepRef = useRef(0);
  const soundEnabledRef = useRef(true);
  const hiddenRef = useRef(false);
  const chatOpenRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    hiddenRef.current = hidden;
    if (typeof window !== 'undefined') {
      window.__sovranoMascotActive = !hidden;
      window.dispatchEvent(new CustomEvent('sovrano:mascot-state', { detail: { active: !hidden } }));
    }
  }, [hidden]);

  useEffect(() => {
    chatOpenRef.current = chatOpen;
  }, [chatOpen]);

  useEffect(() => {
    if (!bubbleMsg) return;
    const timer = setTimeout(() => {
      setBubbleMsg(null);
    }, 8000);
    return () => clearTimeout(timer);
  }, [bubbleMsg]);

  const getAudioCtx = useCallback((): AudioContext | null => {
    if (!soundEnabledRef.current || typeof window === 'undefined') return null;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    if (!audioCtxRef.current) audioCtxRef.current = new AC();
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playGiggleSound = useCallback(() => {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [520, 640, 580, 740, 660];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.095;
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.24, t + 0.055);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, t + 0.085);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.09);
    });
  }, [getAudioCtx]);

  const playSnapSound = useCallback(() => {
    const ctx = getAudioCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }, [getAudioCtx]);

  const triggerState = useCallback(
    (
      nextSprite: SpriteKey,
      opts?: { anim?: AnimMode; msg?: string | null; keepBubble?: boolean; particle?: string }
    ) => {
      setSprite(nextSprite);
      setAnim(opts?.anim ?? 'spin');
      setAnimKey((k) => k + 1);
      if (opts?.particle) {
        setParticle({ emoji: opts.particle, key: Date.now() + Math.random() });
      }
      if (!opts?.keepBubble) {
        if (opts?.msg === null) {
          setBubbleMsg(null);
        } else if (typeof opts?.msg === 'string') {
          setBubbleMsg(opts.msg);
        }
      }
    },
    []
  );

  // Hydrate saved hidden/sound prefs, preload sprites, unlock Web Audio on first gesture
  useEffect(() => {
    lastInteractRef.current = Date.now();
    let savedHidden = false;
    let savedSound = true;
    try {
      savedHidden = localStorage.getItem(HIDDEN_STORAGE_KEY) === '1';
      const s = localStorage.getItem(SOUND_STORAGE_KEY);
      if (s === '0') savedSound = false;
    } catch {
      // ignore storage errors
    }

    queueMicrotask(() => {
      setHidden(savedHidden);
      setSoundEnabled(savedSound);
      setMounted(true);
    });

    Object.values(SPRITES).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });

    const unlock = () => {
      getAudioCtx();
    };
    window.addEventListener('pointerdown', unlock, { once: true });

    // Opening 360 welcome spin
    const spinTimer = setTimeout(() => {
      triggerState('welcome', { anim: 'spin', keepBubble: true, particle: '👋' });
    }, 350);

    return () => {
      clearTimeout(spinTimer);
      window.removeEventListener('pointerdown', unlock);
    };
  }, [getAudioCtx, triggerState]);

  // Follow scroll gently when not manually dragged
  useEffect(() => {
    if (!mounted) return;
    const onScroll = () => {
      if (customPos) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, window.scrollY / maxScroll);
      setScrollLift(Math.round(ratio * 24));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mounted, customPos]);

  // Clamp custom dragged position on window resize
  useEffect(() => {
    if (!customPos) return;
    const onResize = () => {
      const dock = dockRef.current;
      if (!dock) return;
      const pad = 12;
      const maxL = Math.max(pad, window.innerWidth - dock.offsetWidth - pad);
      const maxT = Math.max(pad, window.innerHeight - dock.offsetHeight - pad);
      setCustomPos((prev) =>
        prev
          ? {
              left: Math.min(Math.max(pad, prev.left), maxL),
              top: Math.min(Math.max(pad, prev.top), maxT),
            }
          : null
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [customPos]);

  // ASUS-style living idle loop (boredom, finger-snap, wave, food suggestions)
  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      if (hiddenRef.current || chatOpenRef.current || isDraggingRef.current || isTickledRef.current) {
        return;
      }
      if (Date.now() - lastInteractRef.current < 7500) return;
      const act = IDLE_ACTIONS[idleStepRef.current % IDLE_ACTIONS.length];
      idleStepRef.current += 1;
      if (act.sound === 'snap') playSnapSound();
      triggerState(act.sprite, {
        anim: act.anim,
        particle: act.particle,
        msg: act.msg,
      });
    }, 7500);
    return () => clearInterval(interval);
  }, [mounted, playSnapSound, triggerState]);

  // Sync with AIChatBot events: sovrano:chat, sovrano:mood, sovrano:lang
  useEffect(() => {
    if (!mounted) return;
    const onChat = (e: Event) => {
      const open = Boolean((e as CustomEvent).detail?.open ?? (e as CustomEvent).detail);
      setChatOpen(open);
      lastInteractRef.current = Date.now();
      if (open) {
        setBubbleMsg(null);
        triggerState('excited', { anim: 'spin', keepBubble: true, particle: '💬' });
      } else {
        triggerState('wink', { anim: 'snap', keepBubble: true });
      }
    };

    const onMood = (e: Event) => {
      const mood = (e as CustomEvent).detail as string | null;
      lastInteractRef.current = Date.now();
      if (mood === 'thinking') {
        triggerState('think', { anim: 'bored', keepBubble: true, particle: '💭' });
      } else if (mood === 'talking' || mood === 'happy') {
        triggerState('excited', { anim: 'spin', keepBubble: true, particle: '✨' });
      } else if (mood === 'error') {
        triggerState('comfort', { anim: 'snap', keepBubble: true });
      }
    };

    const onLang = () => {
      lastInteractRef.current = Date.now();
      triggerState('wave', { anim: 'spin', keepBubble: true, particle: '✨' });
    };

    window.addEventListener('sovrano:chat', onChat);
    window.addEventListener('sovrano:mood', onMood);
    window.addEventListener('sovrano:lang', onLang);
    return () => {
      window.removeEventListener('sovrano:chat', onChat);
      window.removeEventListener('sovrano:mood', onMood);
      window.removeEventListener('sovrano:lang', onLang);
    };
  }, [mounted, triggerState]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    lastInteractRef.current = Date.now();
    isDraggingRef.current = true;
    movedRef.current = false;
    const rect = dockRef.current?.getBoundingClientRect();
    if (rect) {
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        left: rect.left,
        top: rect.top,
      };
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (isDraggingRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (!movedRef.current && Math.hypot(dx, dy) < 6) return;
      movedRef.current = true;

      const dock = dockRef.current;
      const dockW = dock?.offsetWidth ?? 112;
      const dockH = dock?.offsetHeight ?? 112;
      const pad = 12;
      const nextLeft = Math.min(Math.max(pad, dragStartRef.current.left + dx), window.innerWidth - dockW - pad);
      const nextTop = Math.min(Math.max(pad, dragStartRef.current.top + dy), window.innerHeight - dockH - pad);

      setCustomPos({ left: nextLeft, top: nextTop });
      setAlignLeft(nextLeft < window.innerWidth / 2);
      return;
    }

    // Not dragging: subtle gaze lean toward cursor + tickle detection!
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    if (imgRef.current) {
      imgRef.current.style.rotate = `y ${nx * 28}deg`;
    }
    rubbedRef.current += Math.abs(e.movementX) + Math.abs(e.movementY);
    if (rubbedRef.current > 140 && !isTickledRef.current) {
      isTickledRef.current = true;
      lastInteractRef.current = Date.now();
      // Tickle: NO speech bubble text — playful giggle sound + animation only!
      setBubbleMsg(null);
      playGiggleSound();
      triggerState('excited', { anim: 'giggle', msg: null, particle: '😄🎵' });
      if (tickleTimerRef.current) clearTimeout(tickleTimerRef.current);
      tickleTimerRef.current = setTimeout(() => {
        isTickledRef.current = false;
        rubbedRef.current = 0;
        setAnim('idle');
      }, 1400);
    }
  };

  const handlePointerLeave = () => {
    if (imgRef.current) imgRef.current.style.rotate = '';
    rubbedRef.current = 0;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    if (movedRef.current) {
      lastInteractRef.current = Date.now();
      playSnapSound();
      triggerState('wink', { anim: 'snap', particle: '✨', msg: 'All set here! Tap me anytime to chat.' });
    }
  };

  const handleMascotClick = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    lastInteractRef.current = Date.now();
    playSnapSound();
    setBubbleMsg(null);
    triggerState('excited', { anim: 'spin', msg: null, particle: '💬' });
    window.__sovranoPendingOpenChat = true;
    window.dispatchEvent(new CustomEvent('sovrano:open-chat', { detail: { lang, toggle: true } }));
  };

  const handleHideMascot = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHidden(true);
    try {
      localStorage.setItem(HIDDEN_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleRestoreMascot = () => {
    setHidden(false);
    lastInteractRef.current = Date.now();
    playSnapSound();
    try {
      localStorage.removeItem(HIDDEN_STORAGE_KEY);
    } catch {
      // ignore
    }
    triggerState('welcome', {
      anim: 'spin',
      particle: '🔥',
      msg: isEs ? '¡Volví! Toca para chatear o arrástrame.' : "I'm back! Tap to chat or drag me anywhere.",
    });
  };

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, next ? '1' : '0');
    } catch {
      // ignore
    }
    if (next) playSnapSound();
  };

  if (!mounted) return null;

  if (hidden) {
    return (
      <button
        type="button"
        onClick={handleRestoreMascot}
        aria-label={isEs ? 'Abrir Asistente Sovrano' : 'Open Sovrano Assistant'}
        className="fixed bottom-[94px] lg:bottom-7 right-[72px] lg:right-[80px] z-40 inline-flex items-center gap-1.5 rounded-full bg-bg border-2 border-brand px-3.5 py-2 text-xs font-bold text-text shadow-lg hover:bg-surface transition cursor-pointer"
      >
        <span aria-hidden="true">🔥</span>
        <span>{isEs ? 'Abrir Asistente' : 'Open Assistant'}</span>
      </button>
    );
  }

  const animClass =
    anim === 'spin'
      ? 'sovrano-mascot-spin'
      : anim === 'snap'
        ? 'sovrano-mascot-snap'
        : anim === 'bored'
          ? 'sovrano-mascot-bored'
          : anim === 'giggle'
            ? 'sovrano-mascot-giggle'
            : 'sovrano-mascot-breathe';

  const dockStyle: React.CSSProperties = customPos
    ? {
        left: `${customPos.left}px`,
        top: `${customPos.top}px`,
        right: 'auto',
        bottom: 'auto',
        touchAction: 'none',
      }
    : {
        transform: `translateY(-${scrollLift}px)`,
        touchAction: 'none',
      };

  return (
    <>
      <style>{`
        .sovrano-mascot-stage { perspective: 900px; }
        .sovrano-mascot-sprite { transform-style: preserve-3d; transform-origin: 50% 100%; }
        @keyframes smFloat { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-6px) rotate(1.2deg); } }
        .sovrano-mascot-float { animation: smFloat 3.2s ease-in-out infinite; }
        @keyframes smBreathe { 0%,100% { transform: scale(1,1); } 50% { transform: scale(1.02,1.03); } }
        .sovrano-mascot-breathe { animation: smBreathe 3.4s ease-in-out infinite; }
        @keyframes smSpin { 0% { transform: rotateY(0deg) scale(1); } 50% { transform: rotateY(180deg) scale(1.08); } 100% { transform: rotateY(360deg) scale(1); } }
        .sovrano-mascot-spin { animation: smSpin 0.85s cubic-bezier(0.22,1,0.36,1); }
        @keyframes smSnap { 0% { transform: scale(1) rotate(0deg); } 25% { transform: scale(0.92,1.08) rotate(-6deg); } 55% { transform: scale(1.12,0.92) rotate(8deg) translateY(-8px); } 80% { transform: scale(0.98,1.02) rotate(-2deg); } 100% { transform: scale(1) rotate(0deg); } }
        .sovrano-mascot-snap { animation: smSnap 0.65s cubic-bezier(0.22,1,0.36,1); }
        @keyframes smBored { 0%,100% { transform: rotate(0deg) translateY(0); } 30% { transform: rotate(-6deg) translateY(2px); } 70% { transform: rotate(5deg) translateY(1px); } }
        .sovrano-mascot-bored { animation: smBored 2.4s ease-in-out infinite; }
        @keyframes smGiggle { 0%,100% { transform: rotate(0deg) scale(1); } 25% { transform: rotate(-7deg) scale(1.05,0.94); } 75% { transform: rotate(7deg) scale(0.95,1.06); } }
        .sovrano-mascot-giggle { animation: smGiggle 0.2s linear infinite; }
        @keyframes smParticle { 0% { opacity: 0; transform: translate(-50%, 6px) scale(0.5); } 25% { opacity: 1; transform: translate(-50%, -10px) scale(1.15); } 100% { opacity: 0; transform: translate(-50%, -34px) scale(0.9); } }
        .sovrano-mascot-particle { animation: smParticle 1.3s ease-out forwards; }
        @media (prefers-reduced-motion: reduce) {
          .sovrano-mascot-float, .sovrano-mascot-breathe, .sovrano-mascot-spin,
          .sovrano-mascot-snap, .sovrano-mascot-bored, .sovrano-mascot-giggle,
          .sovrano-mascot-particle { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div
        ref={dockRef}
        style={dockStyle}
        className={`fixed bottom-[88px] lg:bottom-4 right-3 lg:right-4 z-40 flex flex-col ${
          alignLeft ? 'items-start' : 'items-end'
        } gap-1.5 select-none transition-transform duration-300`}
      >
        {bubbleMsg && !chatOpen && (
          <div className="relative max-w-[13.5rem] sm:max-w-[15rem] rounded-2xl bg-bg border-2 border-brand px-3 py-2 pr-8 mb-1 shadow-xl text-xs sm:text-sm text-text">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setBubbleMsg(null);
                lastInteractRef.current = Date.now();
              }}
              title={isEs ? 'Cerrar' : 'Dismiss'}
              aria-label={isEs ? 'Cerrar' : 'Dismiss'}
              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full hover:bg-border text-brand font-bold text-xs flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
            <p className="font-semibold leading-snug">{bubbleMsg}</p>
          </div>
        )}

        {/* Controls docked cleanly above mascot so they NEVER overlap the mascot's head */}
        <div className="flex items-center gap-1.5 mb-0.5">
          <button
            type="button"
            onClick={handleToggleSound}
            title={soundEnabled ? (isEs ? 'Silenciar' : 'Mute sound') : (isEs ? 'Activar sonido' : 'Unmute sound')}
            aria-label={soundEnabled ? (isEs ? 'Silenciar mascota' : 'Mute mascot sound') : (isEs ? 'Activar sonido de mascota' : 'Unmute mascot sound')}
            className="w-7 h-7 rounded-full bg-bg border border-brand text-text hover:bg-surface text-xs flex items-center justify-center shadow-sm cursor-pointer transition"
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          <button
            type="button"
            onClick={handleHideMascot}
            title={isEs ? 'Ocultar Asistente' : 'Hide Assistant'}
            aria-label={isEs ? 'Ocultar Asistente' : 'Hide Assistant'}
            className="w-7 h-7 rounded-full bg-bg border border-brand text-text hover:bg-accent text-xs font-bold flex items-center justify-center shadow-sm cursor-pointer transition"
          >
            ✕
          </button>
        </div>

        <div className="sovrano-mascot-stage relative group">
          {particle && (
            <span
              key={particle.key}
              aria-hidden="true"
              className="sovrano-mascot-particle pointer-events-none absolute -top-5 left-1/2 text-xl z-30"
            >
              {particle.emoji}
            </span>
          )}

          <span className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-surface border border-border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand shadow-sm opacity-0 group-hover:opacity-100 transition">
            {isEs ? 'Toca / Arrastra' : 'Tap / Drag'}
          </span>

          <button
            ref={btnRef}
            type="button"
            aria-label={isEs ? 'Asistente Sovrano (Toca para chatear o arrastra)' : 'Sovrano AI Assistant (Tap to chat or drag to move)'}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onPointerUp={handlePointerUp}
            onClick={handleMascotClick}
            className="sovrano-mascot-float cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-2xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              key={animKey}
              src={SPRITES[sprite]}
              alt="Sovrano Kitchen Mascot"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className={`sovrano-mascot-sprite ${animClass} w-20 h-20 sm:w-24 sm:h-24 lg:w-36 lg:h-36 object-contain drop-shadow-lg`}
            />
          </button>
        </div>
      </div>
    </>
  );
}
