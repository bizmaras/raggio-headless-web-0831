import { notFound } from "next/navigation";
import Link from "next/link";
import { hasLocale, getDictionary } from "./dictionaries";
import type { Locale } from "./dictionaries";
import Header from "../../components/Header";
import HeroSection from "../../components/HeroSection";
import SignatureDishShowcase from "../../components/SignatureDishShowcase";
import ScrollReveal from "../../components/ScrollReveal";
import PromotionsSection from "../../components/PromotionsSection";
import Footer from "../../components/Footer";
import ScrollToTop from "../../components/ScrollToTop";
import FAQ from "../../components/FAQ";
import ReviewCta from "../../components/ReviewCta";
import StickyMobileBar from "../../components/StickyMobileBar";
import CateringSection from "../../components/CateringSection";
import AnnouncementBar from "../../components/AnnouncementBar";
import DeferredWidgets from "../../components/DeferredWidgets";
import MenuGroupGrid from "../../components/menu/MenuGroupGrid";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang as Locale);
  const isEs = lang === "es";

  return (
    <>
      <AnnouncementBar lang={lang} />
      <Header lang={lang} dict={dict} />
      <main className="min-h-screen bg-bg text-text w-full max-w-full">
        <HeroSection dict={dict} lang={lang} />

        <ScrollReveal>
          <SignatureDishShowcase dict={dict} lang={lang} />
        </ScrollReveal>

        {/* ===== LIGHT "TABLE" ZONE: featured menu categories, deals, catering, FAQ ===== */}
        <div className="surface-milk">
        <section
          id="menu"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-[150px] md:scroll-mt-[270px]"
          style={{ scrollMarginTop: 'calc(var(--sticky-category-top, 160px) + 16px)' }}
        >
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div className="ds-section-heading">
                <span className="ds-badge ds-badge-gold w-fit">
                  {isEs ? 'Explorar por categoría' : 'Browse by category'}
                </span>
                <h2 className="type-h2 text-ink-deep">
                  {dict.menu.title}
                </h2>
              </div>
              <Link href={`/${lang}/menu`} className="btn-primary shrink-0">
                {isEs ? 'Menú completo' : 'Full Menu'}
              </Link>
            </div>
          </ScrollReveal>

          <MenuGroupGrid
            lang={lang}
            categoriesDict={dict.categories as Record<string, string>}
          />
        </section>
        <ScrollReveal>
          <div className="w-full bg-parchment border-t border-hairline/80">
            <PromotionsSection dict={dict} />
          </div>
        </ScrollReveal>
        <div className="w-full bg-parchment border-t border-hairline">
          <CateringSection dict={dict} lang={lang} />
        </div>
        <ScrollReveal>
          <FAQ dict={dict} />
        </ScrollReveal>
        <ReviewCta lang={lang} />
        </div>
      </main>
      <Footer dict={dict} lang={lang} />
      <ScrollToTop />
      <StickyMobileBar dict={dict} />
      <DeferredWidgets />
    </>
  );
}