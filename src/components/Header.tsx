'use client';

import { useState } from 'react';
import Image from 'next/image';
import LanguageSwitcher from './LanguageSwitcher';
import { getOrderUrl, STORE } from '@/config/ordering';
import { getStickyOffset, smoothScrollTo } from '@/lib/smoothScroll';

interface HeaderProps {
  lang?: string;
  dict?: {
    nav?: {
      menu?: string;
      deals?: string;
      reviews?: string;
      catering?: string;
      hours_location?: string;
      order?: string;
      coming_soon?: string;
    };
  };
}

export default function Header({ lang = 'en', dict }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: dict?.nav?.menu || 'Menu', href: `/${lang}/menu` },
    { name: dict?.nav?.deals || 'Deals & Specials', href: `/${lang}#deals` },
    { name: dict?.nav?.catering || 'Catering', href: `/${lang}#catering` },
    { name: dict?.nav?.hours_location || 'Hours & Location', href: `/${lang}#location` },
  ];

  const orderText = dict?.nav?.order || 'Order Online';
  const comingSoonText = dict?.nav?.coming_soon || (lang === 'es' ? 'Muy pronto' : 'Coming soon');
  const orderUrl = getOrderUrl();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (typeof window === 'undefined') return;

    const isSamePage =
      window.location.pathname === `/${lang}` ||
      window.location.pathname === `/${lang}/` ||
      window.location.pathname === '/';

    if (isSamePage && href.includes('#')) {
      const hash = href.split('#')[1];
      const target = document.getElementById(hash);
      if (target) {
        e.preventDefault();
        setIsMobileMenuOpen(false);

        const totalOffset = getStickyOffset();
        const targetTop = target.getBoundingClientRect().top + window.scrollY;
        smoothScrollTo(targetTop - totalOffset);
        window.history.pushState(null, '', href);
        return;
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full h-[76px] sm:h-20 lg:h-24 bg-milk/95 backdrop-blur-md border-b border-hairline isolate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">

          {/* LEFT: LOGO */}
          <div className="flex items-center gap-3">
            <a
              href={`/${lang}`}
              className="flex items-center shrink-0 h-[56px] w-[51px] sm:h-16 sm:w-[59px] lg:h-[76px] lg:w-[70px]"
              aria-label="Sovrano Kitchen Home"
            >
              <Image
                src="/images/sovrano-logo.svg"
                alt="Sovrano Kitchen"
                width={70}
                height={76}
                unoptimized
                className="h-full w-full object-contain"
              />
            </a>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2 rounded-lg text-base font-semibold text-cocoa hover:text-gold hover:bg-parchment transition-all cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-5">
            <LanguageSwitcher currentLang={lang} />

            <a
              href={STORE.phoneHref}
              className="text-base font-bold text-cocoa hover:text-gold transition-colors flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-parchment border border-transparent hover:border-hairline"
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-ember/15 text-gold border border-ember/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span>{STORE.phoneDisplay}</span>
            </a>
            <a
              href={orderUrl ?? STORE.phoneHref}
              target={orderUrl ? '_blank' : undefined}
              rel={orderUrl ? 'noopener noreferrer' : undefined}
              className="btn-gold px-6 py-2.5 text-base"
            >
              {orderUrl ? orderText : (lang === 'es' ? 'Llamar para ordenar' : 'Call to order')}
            </a>
          </div>

          {/* RIGHT: MOBILE CONTROLS */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <LanguageSwitcher currentLang={lang} />

            <a
              href={STORE.phoneHref}
              aria-label="Call Sovrano Kitchen"
              className="flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-xl bg-ember/15 border border-ember/40 text-gold hover:bg-ember hover:text-ink-deep transition-all cursor-pointer active:scale-95 shrink-0"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </a>

            <a
              href={orderUrl ?? STORE.phoneHref}
              target={orderUrl ? '_blank' : undefined}
              rel={orderUrl ? 'noopener noreferrer' : undefined}
              className="btn-gold text-xs px-3 min-h-[44px] whitespace-nowrap shrink-0"
            >
              {orderUrl ? (orderText === 'Ordenar Ahora' ? 'Ordenar' : 'Order') : (lang === 'es' ? 'Ordenar' : 'Call to order')}
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-xl bg-parchment border border-hairline text-cocoa hover:text-gold hover:border-gold/50 transition-colors cursor-pointer active:scale-95 shrink-0"
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-hairline bg-milk px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="flex items-center justify-between px-4 py-3 rounded-lg text-lg font-bold text-cocoa hover:text-gold hover:bg-parchment transition-colors cursor-pointer"
            >
              <span>{link.name}</span>
            </a>
          ))}
          <div className="pt-4 border-t border-hairline">
            <a
              href={STORE.phoneHref}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-parchment text-cocoa hover:text-gold font-bold text-base border border-hairline transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gold">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {lang === 'es' ? `Llamar al ${STORE.phoneDisplay}` : `Call ${STORE.phoneDisplay}`}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}