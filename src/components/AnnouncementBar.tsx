'use client';

/**
 * AnnouncementBar — replaces WelcomePopup.tsx
 *
 * Why:
 * - The old modal fired 3s after load, covered the page on mobile (Google's
 *   "intrusive interstitial" pattern) and closed with a confirmshaming link
 *   ("No thanks, I'll pay full price.").
 * - It collected name/email/phone into a Google Apps Script, THEN told the user to
 *   register again on FoodTec to actually get the 20% — which FoodTec already
 *   offers in its own "SUBSCRIBE AND GET 20% OFF — 20% Off on your first web order"
 *   popup. Customers were asked for the same data twice, on two brands.
 * - This bar collects nothing. It states the real offer, where it is claimed, and
 *   can be dismissed with a neutral "Dismiss" control.
 *
 * Zero-CLS dismissal: an inline script (runs during HTML parse, before paint)
 * sets html[data-offer-dismissed] so returning visitors never see a flash.
 */

import { useCallback } from 'react';
import { IS_LAUNCHED } from '@/config/ordering';
import enDict from '../../messages/en.json';
import esDict from '../../messages/es.json';

const STORAGE_KEY = 'sovrano_offer_bar_dismissed_v1';

const COPY = {
  en: {
    label: 'Philly Style Express Pizza is now Sovrano Kitchen — Newark, DE',
    dismiss: 'Dismiss announcement',
  },
  es: {
    label: 'Philly Style Express Pizza ahora es Sovrano Kitchen — Newark, DE',
    dismiss: 'Cerrar aviso',
  },
} as const;

export default function AnnouncementBar({ lang = 'en' }: { lang?: string }) {
  const t = lang === 'es' ? COPY.es : COPY.en;

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* private mode — fall through */
    }
    document.documentElement.setAttribute('data-offer-dismissed', '1');
  }, []);

  return (
    <>
      <script
        // Runs before the bar is painted; avoids flash + layout shift.
        dangerouslySetInnerHTML={{
          __html: `try{if(localStorage.getItem('${STORAGE_KEY}'))document.documentElement.setAttribute('data-offer-dismissed','1')}catch(e){}`,
        }}
      />
      <div
        role="region"
        aria-label={t.label}
        className="offer-bar relative z-[60] w-full bg-parchment text-ink-deep border-b border-hairline"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-10 py-2 pl-3 pr-11 sm:px-12 flex items-center justify-center gap-3 text-[13px] sm:text-sm leading-snug">
          <p className="text-center font-medium">
            {t.label}
          </p>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t.dismiss}
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-ink-deep/80 hover:text-ink-deep hover:bg-ink-deep/10 transition-colors cursor-pointer"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
