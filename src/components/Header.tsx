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
    <header className="sticky top-0 z-50 w-full h-[var(--header-height)] bg-bg/95 backdrop-blur-md border-b border-border isolate">
      <div className="max-w-[var(--container)] mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">

          {/* LEFT: LOGO */}
          <div className="flex items-center shrink-0">
            <a
              href={`/${lang}`}
              className="flex items-center shrink-0 py-1.5 pr-2"
              aria-label="Sovrano Kitchen Home"
            >
              <Image
                src="/brand/logo-icon-primary.svg"
                alt="Sovrano Kitchen"
                width={49}
                height={48}
                unoptimized
                className="h-10 w-[41px] lg:h-12 lg:w-[49px] object-contain"
              />
            </a>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-2.5 xl:px-3 py-2 text-[0.8125rem] xl:text-[0.875rem] font-semibold uppercase tracking-[0.04em] xl:tracking-[0.06em] text-brand hover:text-text border-b-2 border-transparent hover:border-brand transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3.5 shrink-0">
            <LanguageSwitcher currentLang={lang} />

            <a
              href={STORE.phoneHref}
              className="text-sm xl:text-base font-semibold text-brand hover:text-text transition-colors flex items-center gap-1.5 xl:gap-2 px-2 py-1.5 rounded-[var(--radius-button)] hover:bg-surface border border-transparent hover:border-border whitespace-nowrap shrink-0"
            >
              <span className="flex items-center justify-center w-7 h-7 rounded-[var(--radius-button)] bg-surface text-brand border border-border shrink-0">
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
              className="btn-gold px-3.5 xl:px-4 py-2 text-xs xl:text-sm whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <span>{orderText}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          {/* RIGHT: MOBILE CONTROLS (no duplicate phone button; phone is in hero footer & sticky bar) */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <LanguageSwitcher currentLang={lang} />

            <a
              href={orderUrl ?? STORE.phoneHref}
              target={orderUrl ? '_blank' : undefined}
              rel={orderUrl ? 'noopener noreferrer' : undefined}
              className="btn-gold text-sm px-3.5 min-h-[44px] whitespace-nowrap shrink-0"
            >
              {orderText}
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