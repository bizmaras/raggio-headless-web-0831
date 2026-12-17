import { notFound } from "next/navigation";
import Link from "next/link";
import { getMenuItems } from "../../lib/menu";
import { categoryToSlug } from "../../lib/slug";
import { hasLocale, getDictionary } from "./dictionaries";
import type { Locale } from "./dictionaries";
import Header from "../../components/Header";
import HeroSlider from "../../components/HeroSlider";
import CategoryRail from "../../components/CategoryRail";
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

const FEATURED_CATEGORIES = [
  "Gourmet Pizza",
  "Cheesesteaks",
  "Chicken Wings",
  "Latin Food",
  "Fresh Salads",
  "Desserts",
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang as Locale);
  const menuItems = await getMenuItems();
  const isEs = lang === "es";

  const categoryCounts = new Map<string, number>();
  for (const item of menuItems) {
    if (!item.Category) continue;
    categoryCounts.set(item.Category, (categoryCounts.get(item.Category) ?? 0) + 1);
  }
  const featuredCategories = FEATURED_CATEGORIES.map((category) => ({
    category,
    slug: categoryToSlug(category),
    count: categoryCounts.get(category) ?? 0,
    displayName: (dict.categories as Record<string, string>)?.[category] || category,
  }));

  return (
    <>
      <AnnouncementBar lang={lang} />
      <Header lang={lang} dict={dict} />
      <main className="min-h-screen bg-ink text-cream w-full max-w-full">
        <HeroSlider dict={dict} lang={lang} />
        <CategoryRail categoriesDict={dict.categories} lang={lang} />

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

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.category}
                href={`/${lang}/menu/${cat.slug}`}
                className="ds-card min-h-[124px] p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-deep"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="type-h3 text-ink-deep group-hover:text-gold transition-colors">
                    {cat.displayName}
                  </h3>
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-gold shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.4}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <span className="ds-badge w-fit tabular-nums">
                  {cat.count} {isEs ? 'platos' : 'items'}
                </span>
              </Link>
            ))}
          </div>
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