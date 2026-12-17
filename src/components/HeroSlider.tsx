'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { getOrderUrl, STORE } from '@/config/ordering';

type Lang = 'en' | 'es';

interface HeroSlide {
  id: string;
  image: string;
  shortName: { en: string; es: string };
  tag: { en: string; es: string };
  title: { en: string; es: string };
  description: { en: string; es: string };
  notes: [{ en: string; es: string }, { en: string; es: string }];
  alt: { en: string; es: string };
}

const SLIDES: HeroSlide[] = [
  {
    id: 'pepperoni',
    image: '/images/hero-pepperoni.webp',
    shortName: { en: 'Pepperoni', es: 'Pepperoni' },
    tag: { en: 'Stone-Baked Classic', es: 'Clásica a la Piedra' },
    title: { en: 'Crisp Pepperoni & Grande Mozzarella', es: 'Pepperoni Crujiente y Grande Mozzarella' },
    description: {
      en: 'Cupped beef pepperoni, 100% Grande Mozzarella, and house tomato sauce on hand-stretched crust.',
      es: 'Pepperoni crujiente, 100% Grande Mozzarella y salsa de tomate de la casa sobre masa artesanal.',
    },
    notes: [
      { en: '100% Grande Mozzarella', es: '100% Grande Mozzarella' },
      { en: 'Stone-Baked Crust', es: 'Horneada a la Piedra' },
    ],
    alt: {
      en: 'Stone-baked pepperoni pizza with melted Grande Mozzarella at Sovrano Kitchen in Newark, DE',
      es: 'Pizza de pepperoni horneada a la piedra con Grande Mozzarella en Sovrano Kitchen, Newark, DE',
    },
  },
  {
    id: 'buffalo',
    image: '/images/hero-buffalo.webp',
    shortName: { en: 'Buffalo Chicken', es: 'Pollo Búfalo' },
    tag: { en: 'House Favorite', es: 'Favorita de la Casa' },
    title: { en: 'Buffalo Chicken Pizza', es: 'Pizza de Pollo Búfalo' },
    description: {
      en: 'Grilled chicken tossed in spicy buffalo sauce, finished with blue cheese dressing and mozzarella.',
      es: 'Pollo a la parrilla con salsa búfalo picante, aderezo de queso azul y mozzarella derretida.',
    },
    notes: [
      { en: 'Grilled Chicken', es: 'Pollo a la Parrilla' },
      { en: 'Blue Cheese + Buffalo', es: 'Queso Azul + Búfalo' },
    ],
    alt: {
      en: 'Buffalo chicken pizza drizzled with house sauce at Sovrano Kitchen in Newark, DE',
      es: 'Pizza de pollo búfalo con salsa de la casa en Sovrano Kitchen, Newark, DE',
    },
  },
  {
    id: 'meatlover',
    image: '/images/hero-meatlover.webp',
    shortName: { en: "Meat Lover's", es: "Meat Lover's" },
    tag: { en: 'Loaded Specialty', es: 'Especialidad de la Casa' },
    title: { en: 'Signature Meat Lover’s', es: 'Meat Lover’s Exclusiva' },
    description: {
      en: 'Four savory meats—ham, bacon, pepperoni, and Italian sausage—baked golden over red sauce.',
      es: 'Cuatro carnes: jamón, tocino, pepperoni y salchicha italiana horneadas sobre salsa roja.',
    },
    notes: [
      { en: '4 Savory Meats', es: '4 Carnes Selectas' },
      { en: 'Hand-Stretched', es: 'Estirada a Mano' },
    ],
    alt: {
      en: 'Meat Lovers pizza topped with pepperoni, sausage, ham, and bacon at Sovrano Kitchen',
      es: 'Pizza Meat Lovers con pepperoni, salchicha, jamón y tocino en Sovrano Kitchen',
    },
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HeroSlider({ dict, lang = 'en' }: { dict?: any; lang?: string }) {
  const loc: Lang = lang === 'es' ? 'es' : 'en';
  const h = dict?.hero || {};
  const baseId = useId();

  const [current, setCurrent] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isAutoPlaying = !userPaused && !hoverOrFocusPaused && !reducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const go = (idx: number) => {
    setCurrent((idx + SLIDES.length) % SLIDES.length);
  };

  const orderUrl = getOrderUrl();
  const activeSlide = SLIDES[current];

  const eyebrow = h.eyebrow || 'Sovrano Kitchen · Newark, DE';
  const headline = h.headline || (loc === 'es' ? 'Pizzas a la Piedra y Sabor Latino' : 'Stone-Baked Pies & Latin Soul');
  const subheadline =
    h.subheadline ||
    (loc === 'es'
      ? 'Masa artesanal, 100% Grande Mozzarella, Philly cheesesteaks y clásicos latinos preparados al momento.'
      : 'Hand-stretched dough, 100% Grande Mozzarella, Philly cheesesteaks, and fresh Latin classics crafted to order.');
  const viewMenuText = h.cta || (loc === 'es' ? 'Ver menú' : 'View Menu');
  const comingSoonText = h.coming_soon || (loc === 'es' ? 'Muy pronto' : 'Coming soon');
  const orderOnlineText = h.cta_order || (loc === 'es' ? 'Ordenar en Línea' : 'Order Online');
  const directionsText = h.directions || (loc === 'es' ? 'Cómo llegar' : 'Get directions');

  return (
    <section
      aria-roledescription="carousel"
      aria-label={h.carousel_label || (loc === 'es' ? 'Platos destacados' : 'Featured dishes')}
      className="relative w-full overflow-hidden surface-oven border-b border-hairline/70"
      onMouseEnter={() => setHoverOrFocusPaused(true)}
      onMouseLeave={() => setHoverOrFocusPaused(false)}
      onFocusCapture={() => setHoverOrFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverOrFocusPaused(false);
        }
      }}
      onTouchStart={(e) => {
        setHoverOrFocusPaused(true);
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current != null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 48) go(current + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }
        setHoverOrFocusPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(current - 1);
        else if (e.key === 'ArrowRight') go(current + 1);
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-7 lg:gap-12 items-center">
          {/* LEFT: Crisp Editorial Copy & Primary CTAs */}
          <div className="order-2 lg:order-1 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="ds-badge ds-badge-gold">{activeSlide.tag[loc]}</span>
              <span className="type-small text-stone font-semibold">{eyebrow}</span>
            </div>

            <h1 id={`${baseId}-h1`} className="type-h1 text-ink-deep">
              {headline}
            </h1>

            <p className="type-body text-cocoa max-w-xl">
              {activeSlide.description[loc]}
            </p>

            {/* Interactive Dish Switcher */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={h.carousel_label || 'Featured dishes'}>
              {SLIDES.map((s, idx) => {
                const active = idx === current;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => go(idx)}
                    className={`min-h-[44px] px-4 rounded-full text-sm font-bold border transition-all cursor-pointer ${
                      active
                        ? 'bg-block-olive text-milk border-block-olive shadow-sm'
                        : 'bg-panel text-cocoa border-hairline hover:border-ember'
                    }`}
                  >
                    {s.shortName[loc]}
                  </button>
                );
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href={orderUrl ?? STORE.phoneHref}
                target={orderUrl ? '_blank' : undefined}
                rel={orderUrl ? 'noopener noreferrer' : undefined}
                className="btn-primary"
              >
                {orderUrl ? orderOnlineText : (loc === 'es' ? 'Llamar para ordenar' : 'Call to order')}
              </a>
              <a href={`/${loc}/menu`} className="btn-secondary">
                {viewMenuText}
              </a>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 type-small text-stone">
              <span>{STORE.address}</span>
              <span aria-hidden="true">·</span>
              <a
                href="https://maps.google.com/?q=681+E+Chestnut+Hill+Rd,+Newark,+DE+19713"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-gold underline underline-offset-4 hover:text-ink-deep"
              >
                {directionsText}
              </a>
            </div>
          </div>

          {/* RIGHT: Vivid Unobscured .webp Photography Frame + Controls Below */}
          <div className="order-1 lg:order-2 space-y-3">
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/11] rounded-3xl overflow-hidden border border-panel-border/40 bg-parchment shadow-xl">
              {SLIDES.map((slide, idx) => {
                const active = idx === current;
                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${h.slide_label || (loc === 'es' ? 'Diapositiva' : 'Slide')} ${idx + 1} / ${SLIDES.length}: ${slide.title[loc]}`}
                    aria-hidden={!active}
                    className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                      active ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt[loc]}
                      fill
                      priority={idx === 0}
                      loading={idx === 0 ? undefined : 'lazy'}
                      quality={85}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover object-[50%_78%]"
                    />
                  </div>
                );
              })}

              {/* Interactive ingredient badges */}
              <span className="hidden sm:inline-flex absolute top-3 left-3 z-10 items-center gap-1.5 rounded-full bg-milk/95 backdrop-blur-md border border-hairline px-3 py-1 text-xs font-bold text-ink-deep shadow-sm">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-block-orange" />
                {activeSlide.notes[0][loc]}
              </span>
              <span className="hidden sm:inline-flex absolute top-3 right-3 z-10 items-center gap-1.5 rounded-full bg-milk/95 backdrop-blur-md border border-hairline px-3 py-1 text-xs font-bold text-ink-deep shadow-sm">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-block-gold" />
                {activeSlide.notes[1][loc]}
              </span>
            </div>

            {/* Clean caption & slide controls below the photo (never covers the food) */}
            <div className="flex items-center justify-between gap-3 px-1">
              <span className="type-small font-bold text-ink-deep truncate">
                {activeSlide.title[loc]}
              </span>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => go(current - 1)}
                  aria-label={h.prev_slide || (loc === 'es' ? 'Diapositiva anterior' : 'Previous slide')}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-ink-deep hover:border-ember transition-colors cursor-pointer"
                >
                  <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="hidden sm:flex items-center gap-1 px-1">
                  {SLIDES.map((s, idx) => {
                    const active = idx === current;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => go(idx)}
                        aria-label={`${h.slide_label || (loc === 'es' ? 'Diapositiva' : 'Slide')} ${idx + 1}: ${s.title[loc]}`}
                        aria-current={active ? 'true' : undefined}
                        className="min-h-[44px] min-w-[28px] inline-flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className={`block h-2.5 rounded-full transition-all ${
                            active ? 'w-6 bg-block-orange' : 'w-2.5 bg-panel-border/60 hover:bg-ink-deep'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => go(current + 1)}
                  aria-label={h.next_slide || (loc === 'es' ? 'Siguiente diapositiva' : 'Next slide')}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-ink-deep hover:border-ember transition-colors cursor-pointer"
                >
                  <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-pressed={userPaused}
                  aria-label={
                    userPaused
                      ? (h.play || (loc === 'es' ? 'Reproducir presentación' : 'Play slideshow'))
                      : (h.pause || (loc === 'es' ? 'Pausar presentación' : 'Pause slideshow'))
                  }
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-parchment border border-hairline text-ink-deep hover:bg-block-gold transition-colors cursor-pointer"
                >
                  {userPaused ? (
                    <svg aria-hidden="true" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
