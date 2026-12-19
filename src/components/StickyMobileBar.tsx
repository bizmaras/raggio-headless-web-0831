'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { getOrderUrl, STORE } from '@/config/ordering';

interface StickyMobileBarProps {
  dict?: {
    sticky_bar?: {
      call?: string;
      order_online?: string;
    };
  };
}

export default function StickyMobileBar({ dict }: StickyMobileBarProps) {
  const pathname = usePathname() || '';
  const isMenuPage = pathname.includes('/menu');
  const [isMenuInView, setIsMenuInView] = useState(false);

  const orderOnlineText = dict?.sticky_bar?.order_online || 'Order Online';
  const orderUrl = getOrderUrl();
  const isEs = orderOnlineText.toLowerCase().includes('línea') || pathname.startsWith('/es');

  useEffect(() => {
    if (isMenuPage) return;

    const menuSection = document.getElementById('menu');
    if (!menuSection || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsMenuInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(menuSection);
    return () => observer.disconnect();
  }, [isMenuPage, pathname]);

  const isVisible = isMenuPage || isMenuInView;
  const callLabel = isEs ? `Llamar ${STORE.phoneDisplay}` : `Call ${STORE.phoneDisplay}`;
  const orderLabel = isEs ? 'Ordenar en Línea' : 'Order Online';

  return (
    <div
      aria-label="Quick order mobile navigation"
      className={`md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FAF6F0]/95 backdrop-blur-md border-t border-[#E6E2CC] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0 shadow-[0_-4px_20px_rgba(22,23,11,0.14)]' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-lg mx-auto">
        <a
          href={orderUrl ?? STORE.phoneHref}
          target={orderUrl ? '_blank' : undefined}
          rel={orderUrl ? 'noopener noreferrer' : undefined}
          className="min-h-[48px] px-3 rounded-xl bg-[#E85D1A] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm active:scale-95 transition-transform"
          aria-label={orderLabel}
        >
          <span>{orderLabel}</span>
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href={STORE.phoneHref}
          className="min-h-[48px] px-3 rounded-xl bg-[#F5B82E] text-[#211F1F] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm active:scale-95 transition-transform"
          aria-label={callLabel}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{callLabel}</span>
        </a>
      </div>
    </div>
  );
}
