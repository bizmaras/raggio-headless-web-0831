'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen } from 'lucide-react';
import { getOrderUrl, STORE } from '@/config/ordering';

interface PromoItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: string;
  details: string;
  ingredients: string[];
  orderUrl: string;
}

interface PromotionsSectionProps {
  dict?: {
    promotions?: {
      title?: string;
      order_deal?: string;
      view_deal?: string;
      coupon_tag?: string;
      items?: Array<{
        id: string;
        tag: string;
        title: string;
        description: string;
        details: string;
      }>;
    };
    menu?: {
      key_ingredients?: string;
    };
  };
}

const FOODTEC_BASE_URL = getOrderUrl() ?? '';

const DEFAULT_PROMOTIONS: PromoItem[] = [
  {
    id: 'promo-1',
    tag: 'COUPON SPECIAL',
    title: '2 XL Pizzas 1 Topping Each',
    description: 'Present coupon when receiving your order. Not to be combined with any other offer. For take-out & delivery only.',
    price: '$29.99',
    details: 'Get two of our generous 18-inch XL thin-crust or hand-tossed pizzas topped with your choice of savory topping on each pie.',
    ingredients: ['Two 18" Extra Large Pizzas', '1 Premium Topping Each', 'Grande Mozzarella', 'Homemade Marinara'],
    orderUrl: FOODTEC_BASE_URL,
  },
  {
    id: 'promo-2',
    tag: 'GAME DAY COMBO',
    title: '1 Large 1-Topping + 10 Wings',
    description: 'The ultimate game day fuel. Choice of bone-in or boneless wings tossed in your signature sauce.',
    price: '$24.99',
    details: 'One large 16-inch pizza paired with 10 jumbo fresh roaster chicken wings with celery, carrots, and house bleu cheese.',
    ingredients: ['1 Large 16" Pizza', '10 Jumbo Wings', 'Choice of Wing Sauce', 'House Ranch or Bleu Cheese'],
    orderUrl: FOODTEC_BASE_URL,
  },
  {
    id: 'promo-3',
    tag: 'COUPON SPECIAL',
    title: '2 Lrg 1 Topping Pizza, 20 Wings & Soda',
    description: 'Present coupon when receiving your order. Not to be combined with any other offer. For take-out & delivery only.',
    price: '$52.99',
    details: 'Includes 2 Large 1-Topping Pizzas, 20 Jumbo Wings, and one 2-Liter Soda of choice.',
    ingredients: ['Grande Mozzarella', 'Jumbo Wings', '2-Liter Soda'],
    orderUrl: FOODTEC_BASE_URL
  },
  {
    id: 'promo-4',
    tag: 'COUPON SPECIAL',
    title: 'Large 1 Topping Pizza & 10 Wings',
    description: 'Present coupon when receiving your order. Not to be combined with any other offer. For take-out & delivery only.',
    price: '$29.99',
    details: 'Includes 1 Large 1-Topping Pizza and 10 Jumbo Wings with celery and choice of dipping sauce.',
    ingredients: ['Grande Mozzarella', 'Jumbo Wings', 'Dipping Sauce'],
    orderUrl: FOODTEC_BASE_URL
  },
  {
    id: 'promo-5',
    tag: 'COUPON SPECIAL',
    title: '2 Medium 1 Topping Pizzas',
    description: 'Present coupon when receiving your order. Not to be combined with any other offer. For take-out & delivery only.',
    price: '$26.99',
    details: 'Includes 2 Medium 1-Topping Pizzas with our signature marinara and fresh mozzarella.',
    ingredients: ['Grande Mozzarella', 'Choice of 1 Topping per Pizza'],
    orderUrl: FOODTEC_BASE_URL
  },
  {
    id: 'promo-6',
    tag: 'COUPON SPECIAL',
    title: '2 XL Pizzas, 20 Wings & 2L Soda',
    description: 'Present coupon when receiving your order. Not to be combined with any other offer. For take-out & delivery only.',
    price: '$59.99',
    details: 'The ultimate party feast: 2 Extra Large 1-Topping Pizzas, 20 Jumbo Wings, and a 2-Liter Soda.',
    ingredients: ['Grande Mozzarella', 'Jumbo Wings', '2-Liter Soda'],
    orderUrl: FOODTEC_BASE_URL
  }
];

export default function PromotionsSection({ dict }: PromotionsSectionProps) {
  const [selectedPromo, setSelectedPromo] = useState<PromoItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background body scroll while modal is open
  useEffect(() => {
    if (!selectedPromo) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedPromo]);

  // Close on Escape key press
  useEffect(() => {
    if (!selectedPromo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPromo(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPromo]);

  const sectionTitle = dict?.promotions?.title || 'Deals & Specials';
  const orderDealText = dict?.promotions?.order_deal || 'Order This Deal';
  const viewDealText = dict?.promotions?.view_deal || 'View Deal Details';

  const promotions = DEFAULT_PROMOTIONS.map((promo, idx) => {
    const localized = dict?.promotions?.items?.[idx];
    if (!localized) return promo;
    return {
      ...promo,
      tag: localized.tag || promo.tag,
      title: localized.title || promo.title,
      description: localized.description || promo.description,
      details: localized.details || promo.details,
    };
  });

  const handleScroll = (direction: 'left' | 'right') => {
    const el = document.getElementById('promotions-carousel');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scrollAmount = el.clientWidth * 0.85;
      el.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: reduced ? 'auto' : 'smooth',
      });
    }
  };

  const isEs = viewDealText.toLowerCase().includes('ver');
  const accentClasses = ['border-t-4 border-t-ember', 'border-t-4 border-t-block-gold', 'border-t-4 border-t-block-olive'] as const;

  return (
    <section
      id="deals"
      className="py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-[150px] md:scroll-mt-[270px]"
      style={{ scrollMarginTop: 'calc(var(--sticky-category-top, 250px) + 20px)' }}
    >
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div>
          <h2 className="type-h2 text-cocoa">
            {sectionTitle}
          </h2>
          <p className="type-small text-stone mt-1">
            {isEs ? 'Válido para llevar y entrega a domicilio' : 'Valid for takeout & delivery online'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label={isEs ? 'Oferta anterior' : 'Previous deal'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-cocoa hover:border-gold hover:text-ink-deep transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label={isEs ? 'Siguiente oferta' : 'Next deal'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-panel border border-hairline text-cocoa hover:border-gold hover:text-ink-deep transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="promotions-carousel"
        className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-3"
      >
        {promotions.map((promo, idx) => (
          <div
            key={promo.id}
            className={`bg-gold-wash text-ink-deep ${accentClasses[idx % accentClasses.length]} snap-start shrink-0 basis-[84%] sm:basis-[47%] lg:basis-[32%] border border-panel-border/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-sm hover:-translate-y-0.5 transition-all duration-300 relative group`}
          >
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="ds-badge ds-badge-gold">
                  {promo.tag}
                </span>
                <span className="type-h3 text-ink-deep tabular-nums">
                  {promo.price}
                </span>
              </div>

              <h3 className="type-h4 text-ink-deep mb-2 line-clamp-1">
                {promo.title}
              </h3>

              <p className="type-small text-stone mb-4 line-clamp-2">
                {promo.description}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-ink-deep/15">
              <button
                type="button"
                onClick={() => setSelectedPromo(promo)}
                className="btn-secondary w-full text-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                {viewDealText}
              </button>

              {(() => {
                const orderUrl = getOrderUrl();
                return (
                  <a
                    href={orderUrl ?? STORE.phoneHref}
                    target={orderUrl ? '_blank' : undefined}
                    rel={orderUrl ? 'noopener noreferrer' : undefined}
                    className="w-full btn-primary py-2.5 px-4 text-xs"
                  >
                    {orderUrl ? orderDealText : (isEs ? 'Llamar para ordenar' : 'Call to order')}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                );
              })()}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL: Deal Details & Ingredients */}
      {selectedPromo && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-ink-deep/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPromo(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-panel border border-panel-border rounded-2xl p-6 max-w-lg w-full shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setSelectedPromo(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-stone hover:text-cream text-xl font-bold cursor-pointer"
            >
              ✕
            </button>

            <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">
              {selectedPromo.tag}
            </span>

            <h3 className="text-2xl font-extrabold text-cream mb-2">
              {selectedPromo.title}
            </h3>

            <div className="text-xl font-extrabold text-gold-bright mb-4">
              {selectedPromo.price}
            </div>

            <p className="text-sm text-stone leading-relaxed mb-4">
              {selectedPromo.details}
            </p>

            <div className="mb-6">
              <span className="text-xs font-bold text-cream uppercase tracking-wider block mb-2">
                {dict?.menu?.key_ingredients || 'Key Inclusions:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedPromo.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="text-xs px-2.5 py-1 rounded-md bg-ink text-stone border border-panel-border font-medium"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {(() => {
              const orderUrl = getOrderUrl();
              return (
                <a
                  href={orderUrl ?? STORE.phoneHref}
                  target={orderUrl ? '_blank' : undefined}
                  rel={orderUrl ? 'noopener noreferrer' : undefined}
                  className="w-full btn-primary py-3 text-sm"
                >
                  {orderUrl ? orderDealText : (isEs ? 'Llamar para ordenar' : 'Call to order')} &rarr;
                </a>
              );
            })()}
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}