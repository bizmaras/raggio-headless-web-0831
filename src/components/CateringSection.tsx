'use client';

import React, { useState, useEffect } from 'react';
import CateringItemCard from './CateringItemCard';
import * as cateringModule from '../data/cateringData';
import { getLocalizedCateringItem } from '../data/cateringTranslations';
import { getOrderUrl, STORE } from '@/config/ordering';
import CateringInquiry from './CateringInquiry';

interface CateringSectionProps {
  lang?: string;
  dict?: {
    catering?: {
      title?: string;
      location_badge?: string;
      subtitle?: string;
      items_count?: string;
      half_size?: string;
      full_size?: string;
      order_catering?: string;
    };
    categories?: Record<string, string>;
  };
}

export default function CateringSection({ dict, lang = 'en' }: CateringSectionProps) {
  const rawItems: any[] = (
    (cateringModule as any).CATERING_ITEMS ||
    (cateringModule as any).cateringItems ||
    (cateringModule as any).default ||
    []
  ).map((item: any) => getLocalizedCateringItem(item, lang));

  const categoriesMap: Record<string, any[]> = {};
  rawItems.forEach((item) => {
    const catName = item.category || 'Other Catering';
    if (!categoriesMap[catName]) {
      categoriesMap[catName] = [];
    }
    categoriesMap[catName].push(item);
  });

  const categories = Object.keys(categoriesMap);

  const sectionTitle = dict?.catering?.title || 'Catering by Sovrano Kitchen';
  const locationBadge = dict?.catering?.location_badge || 'Newark, Delaware';
  const sectionSubtitle = dict?.catering?.subtitle || 'Feeding a crowd in Newark? All catering trays are available in Half or Full sizes.';
  const itemsCountLabel = dict?.catering?.items_count || 'items';
  const halfLabel = dict?.catering?.half_size || 'HALF';
  const fullLabel = dict?.catering?.full_size || 'FULL';

  const isEs = lang === 'es';

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeSubcat, setActiveSubcat] = useState<{ name: string; count: number } | null>(null);
  const visibleCategories = selectedCategory === 'ALL' ? categories : categories.filter((c) => c === selectedCategory);

  // Track active subcategory as user scrolls through catering items
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (categories.length === 0) return;

    const firstCat = categories[0];
    const firstDisplayName = dict?.categories?.[firstCat] || firstCat;
    setActiveSubcat({ name: firstDisplayName, count: categoriesMap[firstCat]?.length || 0 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const catKey = entry.target.getAttribute('data-catering-cat');
            if (catKey && categoriesMap[catKey]) {
              const displayName = dict?.categories?.[catKey] || catKey;
              setActiveSubcat({ name: displayName, count: categoriesMap[catKey].length });
            }
          }
        });
      },
      { rootMargin: '-200px 0px -50% 0px', threshold: 0 }
    );

    categories.forEach((cat) => {
      const el = document.getElementById(`cat-sec-${cat}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [categories.length]);

  return (
    <section
      id="catering"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 scroll-mt-[150px] md:scroll-mt-[270px]"
      style={{ scrollMarginTop: 'calc(var(--sticky-category-top, 250px) + 20px)' }}
    >
      {/* Clean Section Header (non-sticky, compact) */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="ds-badge ds-badge-gold mb-2 w-fit">{locationBadge}</span>
          <h2 className="type-h2 text-ink-deep">
            {sectionTitle}
          </h2>
          <p className="type-body text-stone mt-1 max-w-2xl">
            {sectionSubtitle}
          </p>
        </div>

        {/* Portion Guide & Quick Call Pill */}
        <div className="flex items-center flex-wrap gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 text-xs bg-panel border border-hairline px-3.5 py-2 rounded-full text-cocoa shadow-sm">
            <span className="font-semibold">
              <strong className="text-gold">{halfLabel}:</strong> 8–10 {isEs ? 'personas' : 'guests'}
            </span>
            <span className="text-hairline">|</span>
            <span className="font-semibold">
              <strong className="text-gold">{fullLabel}:</strong> 15–20 {isEs ? 'personas' : 'guests'}
            </span>
          </div>

          <a
            href={STORE.phoneHref}
            className="btn-primary py-2 px-4 text-sm"
            aria-label={`Call Sovrano Kitchen for Catering: ${STORE.phoneDisplay}`}
          >
            <svg aria-hidden="true" className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{STORE.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Quote inquiry right below catering header and above tray cards */}
      <CateringInquiry lang={lang} />

      {/* Interactive Category Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2" role="tablist" aria-label={isEs ? 'Categorías de catering' : 'Catering categories'}>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'ALL'}
          onClick={() => setSelectedCategory('ALL')}
          className={`min-h-[44px] px-4 rounded-full text-sm font-bold border transition-colors cursor-pointer ${
            selectedCategory === 'ALL'
              ? 'bg-block-gold text-on-gold border-ink-deep/25 shadow-sm'
              : 'bg-panel text-cocoa border-hairline hover:border-ember'
          }`}
        >
          {isEs ? 'Todos' : 'All'} ({Object.values(categoriesMap).reduce((sum, arr) => sum + arr.length, 0)})
        </button>
        {categories.map((cat) => {
          const displayCat = dict?.categories?.[cat] || cat;
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[44px] px-4 rounded-full text-sm font-bold border transition-colors cursor-pointer ${
                active
                  ? 'bg-block-gold text-on-gold border-ink-deep/25 shadow-sm'
                  : 'bg-panel text-cocoa border-hairline hover:border-ember'
              }`}
            >
              {displayCat} ({categoriesMap[cat].length})
            </button>
          );
        })}
      </div>

      {/* Category Sections & Tray Items */}
      {visibleCategories.map((categoryName) => {
        const items = categoriesMap[categoryName];
        const displayCategoryName = dict?.categories?.[categoryName] || categoryName;

        return (
          <div
            key={categoryName}
            id={`cat-sec-${categoryName}`}
            data-catering-cat={categoryName}
            className="mb-12 scroll-mt-[210px]"
          >
            <h3 className="pt-2 pb-3 mb-6 border-b border-hairline text-ink-deep flex items-center justify-between type-h3">
              <span>{displayCategoryName}</span>
              <span className="ds-badge">
                {items.length} {itemsCountLabel}
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item, index) => {
                const isLastItem = index === items.length - 1;
                const isSingleOrphanOnDesktop = isLastItem && items.length % 3 === 1;

                return (
                  <div
                    key={item.id || item.name || index}
                    className={isSingleOrphanOnDesktop ? 'lg:col-span-3 max-w-md mx-auto w-full' : ''}
                  >
                    <CateringItemCard
                      name={item.name}
                      desc={item.description || item.desc}
                      half={item.halfTrayPrice || item.half}
                      full={item.fullTrayPrice || item.full}
                      servesHalf={item.servesHalf}
                      servesFull={item.servesFull}
                      halfLabel={halfLabel}
                      fullLabel={fullLabel}
                      lang={lang}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Bottom Event Booking & Inquiry Card (single dark olive CTA block) */}
      <div className="surface-olive border border-panel-border rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden mt-8 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-1">
              {isEs ? 'EVENTOS, OFICINAS Y FIESTAS' : 'FOR PARTIES, OFFICES & EVENTS'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gold-bright mb-2">
              {isEs ? '¿Planeas un Evento en Newark?' : 'Planning an Event in Newark, DE?'}
            </h3>
            <p className="text-xs sm:text-sm text-stone leading-relaxed">
              {isEs
                ? 'Preparamos tepsis frescas para grupos de 10 a 200+ personas. Llámanos para armar un paquete personalizado con bandejas de pasta, subs, alitas o pizzas de nuestro menú regular.'
                : 'We prepare fresh, piping-hot catering trays for gatherings of 10 to 200+ guests. Call our team to customize your package with pasta trays, subs, wings, and pizzas from our regular menu.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={STORE.phoneHref}
              className="btn-gold w-full sm:w-auto py-3 px-6 text-sm font-bold shadow-lg"
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{isEs ? `Llamar: ${STORE.phoneDisplay}` : `Call: ${STORE.phoneDisplay}`}</span>
            </a>
            {(() => {
              const orderUrl = getOrderUrl();
              return (
                <a
                  href={orderUrl ?? STORE.phoneHref}
                  target={orderUrl ? '_blank' : undefined}
                  rel={orderUrl ? 'noopener noreferrer' : undefined}
                  className="w-full sm:w-auto py-3 px-6 rounded-full border border-panel-border bg-panel text-cream hover:border-gold/60 text-sm font-bold text-center transition-all"
                >
                  {orderUrl ? (isEs ? 'Pedir Online' : 'Order Online') : (isEs ? 'Llamar para ordenar' : 'Call to order')}
                </a>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}