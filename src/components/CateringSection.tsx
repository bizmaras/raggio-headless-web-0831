'use client';

import React, { useState } from 'react';
import CateringItemCard from './CateringItemCard';
import * as cateringModule from '../data/cateringData';
import { getLocalizedCateringItem } from '../data/cateringTranslations';
import { STORE } from '@/config/ordering';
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
  const rawItems: cateringModule.CateringItem[] = (
    cateringModule.CATERING_ITEMS || []
  ).map((item) => getLocalizedCateringItem(item, lang));

  const categoriesMap: Record<string, cateringModule.CateringItem[]> = {};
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
  const halfLabel = dict?.catering?.half_size || 'HALF';
  const fullLabel = dict?.catering?.full_size || 'FULL';

  const isEs = lang === 'es';

  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] || '');
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const activeCat = selectedCategory && categoriesMap[selectedCategory] ? selectedCategory : (categories[0] || '');
  const activeItems = activeCat ? (categoriesMap[activeCat] || []) : [];
  const isExpanded = expandedCat === activeCat;
  const visibleItems = isExpanded ? activeItems : activeItems.slice(0, 6);
  const remainingCount = Math.max(0, activeItems.length - visibleItems.length);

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

      {/* Interactive Subcategory Tabs */}
      <div className="mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2" role="tablist" aria-label={isEs ? 'Subcategorías de catering' : 'Catering subcategories'}>
        {categories.map((cat) => {
          const displayCat = dict?.categories?.[cat] || cat;
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedCat(null);
              }}
              className={`shrink-0 min-h-[44px] px-4 rounded-[var(--radius-button)] text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-bg text-brand border-2 border-brand shadow-sm'
                  : 'bg-bg/60 text-text border border-border hover:border-brand hover:text-brand'
              }`}
            >
              {displayCat}
            </button>
          );
        })}
      </div>

      {/* Active Subcategory Tray Grid */}
      {activeCat && (
        <div
          id={`cat-sec-${activeCat}`}
          data-catering-cat={activeCat}
          className="mb-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleItems.map((item, index) => (
              <CateringItemCard
                key={item.id || item.name || index}
                name={item.name}
                desc={item.description}
                half={item.halfTrayPrice}
                full={item.fullTrayPrice}
                servesHalf={item.servesHalf}
                servesFull={item.servesFull}
                halfLabel={halfLabel}
                fullLabel={fullLabel}
                lang={lang}
              />
            ))}
          </div>

          {remainingCount > 0 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setExpandedCat(activeCat)}
                className="btn-secondary"
              >
                {isEs
                  ? `Ver más en ${dict?.categories?.[activeCat] || activeCat}`
                  : `Show more in ${dict?.categories?.[activeCat] || activeCat}`}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Bottom Event Booking & Inquiry Card (light surface) */}
      <div className="bg-bg border border-border rounded-[var(--radius-card)] p-6 sm:p-8 relative overflow-hidden mt-8 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="type-small font-semibold text-brand uppercase tracking-wider block mb-2">
              {isEs ? 'EVENTOS, OFICINAS Y FIESTAS' : 'FOR PARTIES, OFFICES & EVENTS'}
            </span>
            <h3 className="type-h2 text-text mb-2">
              {isEs ? '¿Planeas un Evento en Newark?' : 'Planning an Event in Newark, DE?'}
            </h3>
            <p className="type-body text-text leading-relaxed">
              {isEs
                ? 'Preparamos tepsis frescas para grupos de 10 a 200+ personas. Llámanos para armar un paquete personalizado con bandejas de pasta, subs, alitas o pizzas de nuestro menú regular.'
                : 'We prepare fresh, piping-hot catering trays for gatherings of 10 to 200+ guests. Call our team to customize your package with pasta trays, subs, wings, and pizzas from our regular menu.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shrink-0">
            <a
              href="#catering-quote"
              onClick={(e) => {
                const target = document.getElementById('catering-quote');
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="btn-primary w-full sm:w-auto whitespace-nowrap"
            >
              <span>{isEs ? 'Solicitar Cotización' : 'Request Quote'}</span>
              <span aria-hidden="true">↑</span>
            </a>
            <a
              href={STORE.phoneHref}
              className="btn-secondary w-full sm:w-auto text-center whitespace-nowrap"
            >
              <svg aria-hidden="true" className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{isEs ? `Llamar: ${STORE.phoneDisplay}` : `Call: ${STORE.phoneDisplay}`}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}