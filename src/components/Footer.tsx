'use client';

import Image from 'next/image';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import InstallAppButton from './InstallAppButton';
import { STORE, SOCIAL } from '@/config/ordering';

interface FooterProps {
  dict?: {
    footer?: {
      description?: string;
      address?: string;
      phone?: string;
      store_hours?: string;
      hours_text?: string;
      get_directions?: string;
      all_rights?: string;
      powered_by?: string;
    };
  };
  lang?: string;
}

export default function Footer({ dict, lang }: FooterProps) {
  const descriptionText = dict?.footer?.description ||
    'Serving Newark, Delaware with artisanal stone-baked pizzas, authentic Philly cheesesteaks, fresh Latin food (pupusas, tacos), pastas, and full-service event catering.';
  const storeHoursText = dict?.footer?.store_hours || 'Store Hours';
  const hoursText = dict?.footer?.hours_text || (lang === 'es' ? STORE.hoursDisplay.es : STORE.hoursDisplay.en);
  const getDirectionsText = dict?.footer?.get_directions || 'Get Directions via Google Maps';
  const allRightsText = dict?.footer?.all_rights || 'All rights reserved.';
  const poweredByText = dict?.footer?.powered_by || 'Freshly prepared for pickup & local delivery';

  return (
    <footer
      id="location"
      className="bg-surface text-text border-t border-border pt-16 pb-32 lg:pb-24 px-6 scroll-mt-[150px] md:scroll-mt-[270px]"
      style={{ scrollMarginTop: 'calc(var(--sticky-category-top, 250px) + 20px)' }}
    >
      <div className="max-w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12 items-start">

        {/* Left: Brand & Social */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center p-2">
              <div className="h-[120px] w-[120px] shrink-0">
                <Image
                  src="/brand/logo-social-media.svg"
                  alt="Sovrano Kitchen — Gourmet Kitchen, Pizza, Breakfast, Pro Catering"
                  width={120}
                  height={120}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          <p className="text-text type-body max-w-md">
            {descriptionText}
          </p>
          <p className="type-small text-brand">
            Formerly Philly Style Express Pizza
          </p>

          <div className="flex items-center gap-2 pt-1">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sovrano Kitchen on Instagram"
              className="inline-flex items-center justify-center w-11 h-11 rounded-[var(--radius-button)] bg-bg border border-border text-brand hover:border-brand transition-colors"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sovrano Kitchen on Facebook"
              className="inline-flex items-center justify-center w-11 h-11 rounded-[var(--radius-button)] bg-bg border border-border text-brand hover:border-brand transition-colors"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right: Visit & Contact Card (No external iframe) */}
        <div className="lg:col-span-7 rounded-[var(--radius-card)] bg-bg border border-border p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 type-body text-text">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-text mb-1">
                  {lang === 'es' ? 'Dirección' : 'Location'}
                </p>
                <p className="type-small text-text">681 E Chestnut Hill Rd, Newark, DE 19713</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-brand shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-text mb-1">{storeHoursText}</p>
                <p className="type-small text-brand font-medium">{hoursText}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand shrink-0" />
              <a
                href={STORE.phoneHref}
                className="text-brand hover:text-brand-hover transition-colors font-semibold py-2 inline-flex items-center min-h-[44px]"
              >
                {STORE.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand shrink-0" />
              <a
                href="mailto:info@sovranokitchen.com"
                className="text-brand hover:text-brand-hover transition-colors font-semibold py-2 inline-flex items-center min-h-[44px] break-all"
              >
                info@sovranokitchen.com
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center gap-3 flex-wrap">
            <a
              href="https://maps.google.com/?q=681+E+Chestnut+Hill+Rd,+Newark,+DE+19713"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2.5 px-5"
            >
              {getDirectionsText}
            </a>
            <InstallAppButton lang={lang} />
          </div>
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-panel-border/60 flex flex-col md:flex-row items-center justify-between text-xs text-stone font-medium gap-4">
        <p>© {new Date().getFullYear()} Sovrano Kitchen. {allRightsText}</p>
        <p>{poweredByText}</p>
      </div>
      <p className="max-w-7xl mx-auto mt-4 pb-8 text-center text-xs text-stone">
        Powered by United Gastronomy
      </p>
    </footer>
  );
}