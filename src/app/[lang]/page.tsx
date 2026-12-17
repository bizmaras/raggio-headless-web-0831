import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getMenuItems } from "../../lib/menu";
import { categoryToSlug, UPCOMING_MENU_CATEGORIES } from "../../lib/slug";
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

  const categoryThumbnails = new Map<string, string>();
  const seenCategories = new Set<string>();
  const allCategories: Array<{
    category: string;
    slug: string;
    displayName: string;
    image: string;
    isIcon?: boolean;
  }> = [];

  for (const item of menuItems) {
    if (!item.Category) continue;
    const itemImage =
      (item as { Image?: string; image?: string }).Image ||
      (item as { Image?: string; image?: string }).image;
    if (itemImage && !categoryThumbnails.has(item.Category)) {
      categoryThumbnails.set(item.Category, itemImage);
    }
    if (seenCategories.has(item.Category)) continue;
    seenCategories.add(item.Category);
    allCategories.push({
      category: item.Category,
      slug: categoryToSlug(item.Category),
      displayName: (dict.categories as Record<string, string>)?.[item.Category] || item.Category,
      image: itemImage || "/images/pizza-pepperoni-wood.jpg",
    });
  }
  for (const cat of allCategories) {
    const bestThumb = categoryThumbnails.get(cat.category);
    if (bestThumb) cat.image = bestThumb;
  }
  for (const cat of UPCOMING_MENU_CATEGORIES) {
    if (seenCategories.has(cat)) continue;
    seenCategories.add(cat);
    allCategories.push({
      category: cat,
      slug: categoryToSlug(cat),
      displayName: (dict.categories as Record<string, string>)?.[cat] || cat,
      image: "/brand/logo-icon-primary.svg",
      isIcon: true,
    });
  }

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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {allCategories.map((cat) => (
              <Link
                key={cat.category}
                href={`/${lang}/menu/${cat.slug}`}
                className="ds-card min-h-[104px] p-4 flex items-center gap-4 hover:-translate-y-0.5 hover:border-brand transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-border bg-bg">
                  <Image
                    src={cat.image}
                    alt={cat.displayName}
                    fill
                    sizes="80px"
                    unoptimized={cat.isIcon}
                    className={
                      cat.isIcon
                        ? "object-contain p-2.5"
                        : "object-cover group-hover:scale-105 transition-transform duration-300"
                    }
                  />
                </div>
                <h3 className="flex-1 min-w-0 font-bold text-lg sm:text-xl text-text group-hover:text-brand transition-colors leading-snug">
                  {cat.displayName}
                </h3>
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 text-brand shrink-0 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.4}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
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