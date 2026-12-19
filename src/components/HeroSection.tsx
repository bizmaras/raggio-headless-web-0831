'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { getOrderUrl, STORE } from '@/config/ordering';
import { getStickyOffset, smoothScrollTo } from '@/lib/smoothScroll';

interface HeroSectionProps {
  lang?: string;
  dict?: {
    hero?: {
      headline?: string;
      subheadline?: string;
      cta?: string;
      cta_order?: string;
      directions?: string;
    };
    nav?: {
      catering?: string;
    };
  };
}

export default function HeroSection({ lang = 'en', dict }: HeroSectionProps) {
  const isEs = lang === 'es';
  const orderUrl = getOrderUrl();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const heroSlides = [
    {
      id: 'pizza',
      label: isEs ? 'Pizza' : 'Pizza',
      src: '/images/pizza-deck-oven-pepperoni.jpg',
      alt: isEs
        ? 'Pizza artesanal de pepperoni en horno de piso en Sovrano Kitchen, Newark, DE'
        : 'Authentic deck-oven pepperoni pizza at Sovrano Kitchen in Newark, DE',
    },
    {
      id: 'breakfast',
      label: isEs ? 'Desayuno' : 'Breakfast',
      src: '/images/dishes/breakfast-house-breakfast-luxury-8k.png',
      alt: isEs
        ? 'Desayunos frescos preparados al momento en Sovrano Kitchen'
        : 'Fresh made-to-order breakfast plates at Sovrano Kitchen',
    },
    {
      id: 'latin',
      label: isEs ? 'Cocina Latina' : 'Latin Food',
      src: '/images/products/cheese-bean-pupusas-luxury.jpg',
      alt: isEs
        ? 'Pupusas y comida latina fresca en Sovrano Kitchen'
        : 'Fresh pupusas and Latin food at Sovrano Kitchen',
    },
    {
      id: 'catering',
      label: 'Catering',
      src: '/images/catering-spread-v2.jpg',
      alt: isEs
        ? 'Catering profesional de pizzas, cheesesteaks y cenas para eventos'
        : 'Pro catering spread with deck-oven pizza, Philly cheesesteaks, and dinner platters',
    },
  ];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 4);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const headline =
    dict?.hero?.headline ||
    (isEs ? 'Pizza al Horno y Cocina Latina' : 'Deck-Oven Pizza & Latin Kitchen');
  const subheadline =
    dict?.hero?.subheadline ||
    (isEs
      ? 'Pizzas crujientes en horno de piso con 100% Grande mozzarella, desayunos frescos, Philly cheesesteaks calientes, platos latinos y catering para eventos — con favoritos mediterráneos muy pronto.'
      : 'Crisp deck-oven pies with 100% Grande mozzarella, all-day breakfast, hot Philly cheesesteaks, fresh Latin plates, and full-service catering — with Mediterranean favorites coming soon.');
  const orderLabel = dict?.hero?.cta_order || (isEs ? 'Ordenar en Línea' : 'Order Online');
  const menuLabel = dict?.hero?.cta || (isEs ? 'Ver menú' : 'View Menu');
  const cateringLabel = dict?.nav?.catering || 'Catering';
  const directionsLabel = dict?.hero?.directions || (isEs ? 'Cómo llegar' : 'Get directions');

  const handleCateringClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('catering');
    if (!target) return;
    e.preventDefault();
    const offset = getStickyOffset();
    const targetTop = target.getBoundingClientRect().top + window.scrollY;
    smoothScrollTo(targetTop - offset);
    window.history.pushState(null, '', `/${lang}#catering`);
  };

  const quickPaths: Array<{
    title: string;
    sub: string;
    href: string;
    img: string;
    alt: string;
    isIcon?: boolean;
    badge?: string;
  }> = [
    {
      title: isEs ? 'Pizza Gourmet' : 'Gourmet Pizza',
      sub: '100% Grande Mozzarella',
      href: `/${lang}/menu/gourmet-pizza`,
      img: '/images/pizza-deck-oven-pepperoni.jpg',
      alt: 'Deck-Oven Pepperoni Pizza',
    },
    {
      title: isEs ? 'Cocina Latina' : 'Latin Kitchen',
      sub: isEs ? 'Pupusas, tacos y más' : 'Pupusas, tacos & more',
      href: `/${lang}/menu/latin-food`,
      img: '/images/products/cheese-bean-pupusas-luxury.jpg',
      alt: 'Latin Kitchen Pupusas',
    },
    {
      title: isEs ? 'Comida Mediterránea' : 'Mediterranean Food',
      sub: isEs ? 'Muy pronto en el menú' : 'Coming soon to our menu',
      href: `/${lang}/menu/mediterranean-food`,
      img: '/brand/logo-icon-primary.svg',
      alt: isEs ? 'Comida Mediterránea' : 'Mediterranean Food',
      isIcon: true,
      badge: isEs ? 'Muy pronto' : 'Coming soon',
    },
    {
      title: 'Cheesesteaks',
      sub: isEs ? 'A la plancha al momento' : 'Seared fresh to order',
      href: `/${lang}/menu/cheesesteaks`,
      img: '/images/cheesesteak-yellow-american.jpg',
      alt: 'Philly Cheesesteak with melted yellow American cheese',
    },
  ];

  return (
    <section
      aria-label={isEs ? 'Presentación principal de Sovrano Kitchen' : 'Sovrano Kitchen hero'}
      className="w-full bg-bg text-text"
    >
      {/* FULL-BLEED APPETITE STAGE */}
      <div className="relative w-full lg:min-h-[600px] lg:flex lg:items-center overflow-hidden bg-surface">
        {/* Desktop Full-Bleed Food Photo Showcase (Pizza • Breakfast • Latin Food • Catering) */}
        <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:absolute lg:inset-0 overflow-hidden">
          {heroSlides.map((slide, idx) => (
            <Image
              key={slide.id}
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              loading={idx === 0 ? 'eager' : 'lazy'}
              sizes="100vw"
              className={`object-cover object-center lg:object-[72%_center] transition-opacity duration-700 ease-out ${
                idx === activeSlide ? 'opacity-100 hero-slow-zoom' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Clean Slide Switcher Pills (bottom-right on desktop, bottom-center on mobile) */}
          <div
            role="tablist"
            aria-label={isEs ? 'Destacados de la cocina' : 'Kitchen highlights'}
            className="absolute bottom-11 sm:bottom-12 lg:bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-8 z-20 inline-flex items-center gap-1.5 rounded-full bg-bg/92 backdrop-blur-md border border-border p-1.5 shadow-lg"
          >
            {heroSlides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveSlide(idx);
                    setPaused(true);
                  }}
                  className={`px-3.5 py-1.5 min-h-[36px] rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-accent text-text shadow-sm'
                      : 'text-text/80 hover:text-text hover:bg-surface'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FLOATING CREAM CONVERSION PANEL (widened so H1 fits cleanly on 2 lines & CTAs stay above the fold at 1440x900) */}
        <div className="relative z-10 w-full max-w-[var(--container)] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-6 lg:mt-0 lg:py-8">
          <div className="w-full lg:max-w-[42rem] rounded-[var(--radius-card)] bg-bg/96 backdrop-blur-md border border-border p-6 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(33,31,31,0.18)]">
            {/* Pickup & Delivery Trust Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-highlight shrink-0" />
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-brand">
                {isEs ? 'Newark, DE · Para Llevar y Entrega' : 'Newark, DE · Pickup & Local Delivery'}
              </span>
            </div>

            <h1 className="type-hero text-text mb-3">
              {headline}
            </h1>

            <p className="type-body text-text mb-5">
              {subheadline}
            </p>

            {/* Primary Conversion CTA + Secondary Actions */}
            <div className="space-y-3 mb-5">
              <a
                href={orderUrl ?? STORE.phoneHref}
                target={orderUrl ? '_blank' : undefined}
                rel={orderUrl ? 'noopener noreferrer' : undefined}
                className="btn-primary w-full min-h-[3.25rem] !text-base whitespace-nowrap"
              >
                <span>{orderLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/${lang}/menu`}
                  className="btn-secondary w-full min-h-[2.75rem] !px-3 !py-2.5 !text-sm whitespace-nowrap"
                >
                  {menuLabel}
                </Link>
                <a
                  href={`/${lang}#catering`}
                  onClick={handleCateringClick}
                  className="btn-secondary w-full min-h-[2.75rem] !px-3 !py-2.5 !text-sm whitespace-nowrap"
                >
                  {cateringLabel}
                </a>
              </div>
            </div>

            {/* Direct Phone & Location Strip */}
            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 type-small text-text">
              <a
                href={STORE.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-brand hover:text-brand-hover transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span>{STORE.phoneDisplay}</span>
              </a>
              <a
                href="https://maps.google.com/?q=681+E+Chestnut+Hill+Rd,+Newark,+DE+19713"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-text hover:text-brand transition-colors"
                aria-label={`${directionsLabel}: ${STORE.address}`}
              >
                <MapPin className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span>681 E Chestnut Hill Rd</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 4-CARD QUICK-ORDER ROW + FULL-WIDTH PRO CATERING BANNER STRIP */}
      <div className="w-full bg-surface border-y border-border">
        <div className="max-w-[var(--container)] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0 items-stretch">
            {quickPaths.map((item) => {
              const cardCls =
                'group snap-start shrink-0 w-[78vw] max-w-[20rem] md:w-auto md:max-w-none min-h-[2.75rem] h-full flex flex-col overflow-hidden rounded-[1.25rem] bg-bg border border-border hover:border-brand hover:-translate-y-1 hover:shadow-[0_16px_36px_-14px_rgba(33,31,31,0.16)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

              return (
                <Link key={item.title} href={item.href} className={cardCls}>
                  <div
                    className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-border ${
                      item.isIcon
                        ? 'bg-surface flex items-center justify-center'
                        : 'bg-bg'
                    }`}
                  >
                    {item.isIcon ? (
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 mt-3">
                        <Image
                          src={item.img}
                          alt={item.alt}
                          fill
                          loading="lazy"
                          unoptimized
                          sizes="112px"
                          className="object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </div>
                    ) : (
                      <Image
                        src={item.img}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 80vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    )}
                    {item.badge && (
                      <span className="pointer-events-none absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-highlight text-text text-xs font-bold uppercase tracking-wider shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-start">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-[clamp(1.125rem,1rem+0.35vw,1.375rem)] text-text group-hover:text-brand transition-colors leading-[1.25]">
                        {item.title}
                      </p>
                      <ArrowRight
                        className="w-5 h-5 text-brand shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-base font-medium text-brand leading-snug mt-1.5">
                      {item.sub}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Full-width Pro Catering Banner Strip (same container width & style language) */}
          <a
            href={`/${lang}#catering`}
            onClick={handleCateringClick}
            className="mt-5 group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[1.25rem] bg-bg border border-border hover:border-brand hover:shadow-[0_12px_28px_-12px_rgba(33,31,31,0.14)] p-4 sm:p-5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="relative w-28 h-20 sm:w-36 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-border bg-surface">
                <Image
                  src="/images/catering-spread-v2.jpg"
                  alt={isEs ? 'Catering Pro — Pizza, Cheesesteak y Platos' : 'Pro Catering — Pizza, Cheesesteaks & Dinners'}
                  fill
                  loading="lazy"
                  sizes="144px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] text-text group-hover:text-brand transition-colors leading-tight">
                  {isEs ? 'Catering Pro' : 'Pro Catering'}
                </p>
                <p className="text-base font-medium text-brand leading-snug mt-1">
                  {isEs
                    ? 'Eventos de 10 a 200+ invitados — bandejas frescas, pizzas, alitas y subs'
                    : 'Events for 10 to 200+ guests — fresh trays, pizzas, wings & subs'}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 shrink-0 min-h-[2.75rem] px-5 rounded-[var(--radius-button)] border-2 border-brand text-brand group-hover:bg-surface group-hover:text-text font-semibold text-sm uppercase tracking-wider transition-colors whitespace-nowrap">
              <span>{isEs ? 'Ver Catering' : 'Explore Catering'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
