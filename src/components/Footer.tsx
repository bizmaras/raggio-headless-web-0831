'use client';

import Image from 'next/image';
import { MapPin, Phone, Clock } from 'lucide-react';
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
    'Serving Newark, Delaware with artisanal stone-baked pizzas, authentic Philly cheesesteaks, fresh pastas, and full-service event catering.';
  const storeHoursText = dict?.footer?.store_hours || 'Store Hours';
  const hoursText = dict?.footer?.hours_text || (lang === 'es' ? STORE.hoursDisplay.es : STORE.hoursDisplay.en);
  const getDirectionsText = dict?.footer?.get_directions || 'Get Directions via Google Maps';
  const allRightsText = dict?.footer?.all_rights || 'All rights reserved.';
  const poweredByText = dict?.footer?.powered_by || 'Freshly prepared for pickup & local delivery';

  return (
    <footer
      id="location"
      className="surface-olive border-t border-panel-border pt-16 pb-32 lg:pb-20 px-6 scroll-mt-[150px] md:scroll-mt-[270px] min-h-[75vh]"
      style={{ scrollMarginTop: 'calc(var(--sticky-category-top, 250px) + 20px)' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">

        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center bg-milk rounded-2xl p-3.5 shadow-md">
              <div className="h-[112px] w-[102px] shrink-0">
                <Image
                  src="/images/sovrano-logo.svg"
                  alt="Sovrano Kitchen"
                  width={102}
                  height={112}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>

          <p className="text-stone text-sm leading-relaxed max-w-md">
            {descriptionText}
          </p>
          <p className="text-xs text-stone/70">
            Formerly Philly Style Express Pizza
          </p>

          <div className="space-y-3 text-sm text-stone">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <span className="text-stone">681 E Chestnut Hill Rd, Newark, DE 19713</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gold shrink-0" />
              <a
                href={STORE.phoneHref}
                className="hover:text-gold transition-colors font-semibold text-cream py-2.5 inline-flex items-center min-h-[44px]"
              >
                {STORE.phoneDisplay}
              </a>
            </div>

            {/* Operating Hours */}
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="text-cream font-medium mb-1">{storeHoursText}</p>
                <p className="text-xs text-stone font-medium">{hoursText}</p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3 flex-wrap">
            <a
              href="https://maps.google.com/?q=681+E+Chestnut+Hill+Rd,+Newark,+DE+19713"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-panel border border-panel-border text-gold-bright hover:bg-gold hover:text-ink font-bold text-xs px-5 py-2.5 rounded-full transition-all duration-200"
            >
              {getDirectionsText}
            </a>
            <InstallAppButton lang={lang} />
            <div className="flex items-center gap-2">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sovrano Kitchen on Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-panel border border-panel-border text-stone hover:text-gold-bright hover:border-gold/60 transition-colors"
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
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-panel border border-panel-border text-stone hover:text-gold-bright hover:border-gold/60 transition-colors"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 h-[340px] rounded-2xl overflow-hidden border border-panel-border shadow-2xl relative bg-milk">
          <iframe
            title="Sovrano Kitchen Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3072.7663363071374!2d-75.72893522345598!3d39.63851087157648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c703ec5e1b59ef%3A0x6b4f74f762a4d3f2!2s681%20E%20Chestnut%20Hill%20Rd%2C%20Newark%2C%20DE%2019713!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-panel-border/60 flex flex-col md:flex-row items-center justify-between text-xs text-stone font-medium gap-4">
        <p>© {new Date().getFullYear()} Sovrano Kitchen. {allRightsText}</p>
        <p>{poweredByText}</p>
      </div>
      <p className="max-w-7xl mx-auto mt-4 text-center text-xs text-stone">
        Powered by United Gastronomy
      </p>
    </footer>
  );
}