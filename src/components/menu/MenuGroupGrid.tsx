'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MENU_GROUPS,
  getSubcategorySlug,
  resolveSubcategoryLabel,
} from '@/data/menuGroups';

interface MenuGroupGridProps {
  lang: string;
  categoriesDict?: Record<string, string>;
}

export default function MenuGroupGrid({ lang, categoriesDict }: MenuGroupGridProps) {
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const isEs = lang === 'es';

  useEffect(() => {
    let raf = 0;
    try {
      const param = new URLSearchParams(window.location.search).get('group');
      if (param && MENU_GROUPS.some((g) => g.id === param)) {
        raf = window.requestAnimationFrame(() => setActiveGroupId(param));
      }
    } catch {
      // ignore
    }
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const activeGroup = activeGroupId
    ? MENU_GROUPS.find((g) => g.id === activeGroupId) ?? null
    : null;

  const toggleGroup = (id: string) => {
    setActiveGroupId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* 6 Group Cards: 2 columns on mobile, 3 columns (2x3) on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {MENU_GROUPS.map((group) => {
          const isOpen = activeGroupId === group.id;
          const label = isEs ? group.title.es : group.title.en;
          const subCount = group.subcategories.length;

          return (
            <button
              key={group.id}
              type="button"
              onClick={() => toggleGroup(group.id)}
              aria-expanded={isOpen}
              aria-controls={`menu-group-panel-${group.id}`}
              className={`min-h-[104px] p-3 sm:p-4 rounded-xl border text-left flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 transition-all duration-200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B5E32] ${
                isOpen
                  ? 'bg-[#F1EEDB] border-2 border-[#5B5E32] shadow-md'
                  : 'bg-[#FAF6F0] border-[#E6E2CC] hover:-translate-y-0.5 hover:border-[#5B5E32] shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-2 sm:contents">
                <div className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-[#E6E2CC] bg-white">
                  <Image
                    src={group.image}
                    alt={label}
                    fill
                    sizes="(max-width: 640px) 56px, 80px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className={`sm:hidden w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#E85D1A] border-[#E85D1A] text-white rotate-90'
                      : 'bg-white border-[#E6E2CC] text-[#5B5E32] group-hover:border-[#E85D1A] group-hover:bg-[#E85D1A] group-hover:text-white'
                  }`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-lg text-[#211F1F] group-hover:text-[#5B5E32] transition-colors leading-snug">
                  {label}
                </h3>
                <p className="text-[11px] sm:text-xs font-semibold text-[#5B5E32] mt-0.5">
                  {subCount} {isEs ? 'categorías' : 'categories'}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={`hidden sm:flex w-9 h-9 rounded-full border items-center justify-center shrink-0 transition-all duration-200 ${
                  isOpen
                    ? 'bg-[#E85D1A] border-[#E85D1A] text-white rotate-90'
                    : 'bg-white border-[#E6E2CC] text-[#5B5E32] group-hover:border-[#E85D1A] group-hover:bg-[#E85D1A] group-hover:text-white'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          );
        })}
      </div>

      {/* Expanded Subcategories Panel */}
      {activeGroup && (
        <div
          id={`menu-group-panel-${activeGroup.id}`}
          className="mt-4 sm:mt-5 rounded-xl border-2 border-[#5B5E32]/40 bg-[#F1EEDB] p-4 sm:p-5 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <h4 className="font-extrabold text-base sm:text-lg text-[#211F1F]">
                {isEs ? activeGroup.title.es : activeGroup.title.en}
              </h4>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#5B5E32] text-white">
                {activeGroup.subcategories.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveGroupId(null)}
              aria-label={isEs ? 'Cerrar grupo' : 'Close group'}
              className="min-h-[44px] min-w-[44px] rounded-lg hover:bg-white/70 text-[#5B5E32] font-bold text-sm flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
            {activeGroup.subcategories.map((sub) => {
              const subLabel = resolveSubcategoryLabel(sub, lang, categoriesDict);
              const slug = getSubcategorySlug(sub);

              return (
                <Link
                  key={sub.category}
                  href={`/${lang}/menu/${slug}`}
                  scroll={true}
                  className="min-h-[48px] px-4 py-3 rounded-lg bg-white border border-[#E6E2CC] hover:border-[#E85D1A] hover:shadow-sm flex items-center justify-between gap-3 transition-all group/sub focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D1A]"
                >
                  <span className="font-bold text-sm sm:text-base text-[#211F1F] group-hover/sub:text-[#E85D1A] transition-colors">
                    {subLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#FAF6F0] border border-[#E6E2CC] group-hover/sub:bg-[#E85D1A] group-hover/sub:border-[#E85D1A] group-hover/sub:text-white text-[#E85D1A] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Allergy Note */}
      <p className="mt-6 text-center text-xs sm:text-sm font-medium text-[#5B5E32]">
        {isEs
          ? 'Para alergias alimentarias, por favor llámenos.'
          : 'Please call us about food allergies.'}
      </p>
    </div>
  );
}
