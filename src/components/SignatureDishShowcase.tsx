'use client';

import { useId, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type Lang = 'en' | 'es';

interface ShowcaseDish {
  id: string;
  categorySlug: string;
  slug: string;
  image: string;
  price: number;
  name: { en: string; es: string };
  category: { en: string; es: string };
  description: { en: string; es: string };
}

const DISHES: ShowcaseDish[] = [
  {
    id: 'plain-cheese',
    categorySlug: 'pizza',
    slug: 'plain-cheese-pizza',
    image: '/images/dishes/pizza-plain-cheese-pizza-luxury-8k.png',
    price: 15.99,
    name: { en: 'Plain Cheese Pizza', es: 'Pizza de Queso Clásica' },
    category: { en: 'Pizza', es: 'Pizza' },
    description: {
      en: 'Classic hand-stretched crust with house pizza sauce and 100% Grande Mozzarella.',
      es: 'Masa artesanal estirada a mano con salsa de la casa y 100% Grande Mozzarella.',
    },
  },
  {
    id: 'tacos',
    categorySlug: 'latin-food',
    slug: 'tacos',
    image: '/images/dishes/latin-tacos-luxury-8k.png',
    price: 13.99,
    name: { en: 'Tacos', es: 'Tacos' },
    category: { en: 'Latin Food', es: 'Comida Latina' },
    description: {
      en: 'Warm tortillas filled to order with savory seasoned meats, cilantro, and lime.',
      es: 'Tortillas calientes rellenas al momento con carnes sazonadas, cilantro y limón.',
    },
  },
  {
    id: 'buffalo-chicken',
    categorySlug: 'gourmet-pizza',
    slug: 'buffalo-chicken-pizza',
    image: '/images/dishes/pizza-buffalo-chicken-pizza-luxury-8k.png',
    price: 20.99,
    name: { en: 'Buffalo Chicken Pizza', es: 'Pizza de Pollo Búfalo' },
    category: { en: 'Gourmet Pizza', es: 'Pizza Gourmet' },
    description: {
      en: 'Grilled chicken, spicy buffalo sauce, blue cheese dressing, and melted Grande Mozzarella.',
      es: 'Pollo a la parrilla, salsa búfalo picante, aderezo de queso azul y Grande Mozzarella.',
    },
  },
  {
    id: 'pupusas',
    categorySlug: 'latin-food',
    slug: 'pupusas',
    image: '/images/dishes/latin-pupusas-luxury-8k.png',
    price: 14.99,
    name: { en: 'Pupusas', es: 'Pupusas' },
    category: { en: 'Latin Food', es: 'Comida Latina' },
    description: {
      en: 'Handmade thick corn tortillas griddled golden, served with curtido and salsa roja.',
      es: 'Tortillas gruesas de maíz hechas a mano, servidas con curtido y salsa roja.',
    },
  },
  {
    id: 'sicilian-meat-lover',
    categorySlug: 'sicilian-pizza',
    slug: 'sicilian-meat-lover',
    image: '/images/dishes/sicilian-sicilian-meat-lover-luxury-8k.png',
    price: 23.99,
    name: { en: 'Sicilian Meat Lover', es: 'Siciliana Amante de la Carne' },
    category: { en: 'Sicilian Pizza', es: 'Pizza Siciliana' },
    description: {
      en: 'Thick pan-baked Sicilian square loaded with pepperoni, sausage, ham, and bacon.',
      es: 'Masa cuadrada siciliana horneada en bandeja con pepperoni, salchicha, jamón y tocino.',
    },
  },
  {
    id: 'empanadas',
    categorySlug: 'latin-food',
    slug: 'empanadas',
    image: '/images/dishes/latin-empanadas-luxury-8k.png',
    price: 11.99,
    name: { en: 'Empanadas', es: 'Empanadas' },
    category: { en: 'Latin Food', es: 'Comida Latina' },
    description: {
      en: 'Crisp golden turnovers stuffed with savory seasoned fillings, fried fresh to order.',
      es: 'Empanadas doradas y crujientes rellenas al momento, fritas frescas para ti.',
    },
  },
  {
    id: 'meat-lovers-stromboli',
    categorySlug: 'strombolis-and-calzones',
    slug: 'meat-lovers-stromboli',
    image: '/images/dishes/stromboli-meat-lovers-stromboli-luxury-8k.png',
    price: 15.99,
    name: { en: 'Meat Lovers Stromboli', es: 'Stromboli Amante de la Carne' },
    category: { en: 'Strombolis & Calzones', es: 'Strombolis y Calzones' },
    description: {
      en: 'Golden baked dough rolled with four savory meats, mozzarella, and marinara on the side.',
      es: 'Masa horneada dorada rellena con cuatro carnes, mozzarella y salsa marinara aparte.',
    },
  },
  {
    id: 'burritos',
    categorySlug: 'latin-food',
    slug: 'burritos',
    image: '/images/dishes/latin-burritos-luxury-8k.png',
    price: 11.99,
    name: { en: 'Burritos', es: 'Burritos' },
    category: { en: 'Latin Food', es: 'Comida Latina' },
    description: {
      en: 'Generous flour tortilla wrapped warm with rice, beans, cheese, and your choice of filling.',
      es: 'Tortilla grande de harina rellena con arroz, frijoles, queso y tu relleno favorito.',
    },
  },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function SignatureDishShowcase({ dict, lang = 'en' }: { dict?: any; lang?: string }) {
  const L: Lang = lang === 'es' ? 'es' : 'en';
  const t = dict?.showcase || {};
  const headingId = useId();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section className="w-full bg-parchment border-y border-hairline py-14 sm:py-16" aria-labelledby={headingId}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div className="ds-section-heading max-w-2xl">
            <span className="ds-badge ds-badge-gold w-fit">
              {t.slider_badge || (L === 'es' ? 'PIZZERÍA Y COCINA LATINA' : 'PIZZERIA & LATIN KITCHEN')}
            </span>
            <h2 id={headingId} className="type-h2 text-cocoa">
              {t.slider_title || (L === 'es' ? '8 Favoritos de la Cocina' : '8 Kitchen Favorites')}
            </h2>
            <p className="type-body text-stone">
              {t.slider_subtitle ||
                (L === 'es'
                  ? 'Desliza por nuestras pizzas a la piedra, sicilianas y clásicos latinos hechos en casa. Toca cualquier plato para ver detalles.'
                  : 'Swipe or scroll through stone-baked pizzas, Sicilian pies, and house-made Latin classics. Tap any dish for full details.')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={t.prev || (L === 'es' ? 'Platos anteriores' : 'Previous dishes')}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-cocoa hover:border-gold hover:text-ink-deep transition-colors cursor-pointer"
            >
              <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={t.next || (L === 'es' ? 'Siguientes platos' : 'Next dishes')}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-cocoa hover:border-gold hover:text-ink-deep transition-colors cursor-pointer"
            >
              <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
        >
          {DISHES.map((dish) => (
            <Link
              key={dish.id}
              href={`/${L}/menu/${dish.categorySlug}/${dish.slug}`}
              className="ds-card snap-start shrink-0 basis-[82%] sm:basis-[46%] lg:basis-[31%] xl:basis-[24%] overflow-hidden flex flex-col group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                <Image
                  src={dish.image}
                  alt={`${dish.name[L]} — Sovrano Kitchen, Newark DE`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="ds-badge text-[11px]">{dish.category[L]}</span>
                    <span className="type-h4 text-cocoa tabular-nums">${dish.price.toFixed(2)}</span>
                  </div>
                  <h3 className="type-h4 text-cocoa mt-2.5 group-hover:text-gold transition-colors">
                    {dish.name[L]}
                  </h3>
                  <p className="type-small text-stone mt-1 line-clamp-2">
                    {dish.description[L]}
                  </p>
                </div>
                <span className="type-small font-bold text-gold inline-flex items-center gap-1">
                  {t.view_details || (L === 'es' ? 'Ver plato' : 'View dish')}
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
