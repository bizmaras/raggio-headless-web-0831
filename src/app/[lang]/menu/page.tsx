import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getMenuItems } from '@/lib/menu';
import { categoryToSlug, UPCOMING_MENU_CATEGORIES } from '@/lib/slug';
import { hasLocale, getDictionary, supportedLocales } from '../dictionaries';
import type { Locale } from '../dictionaries';
import { SITE_URL } from '@/lib/site';
import { IS_LAUNCHED } from '@/config/ordering';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import StickyMobileBar from '@/components/StickyMobileBar';
import MenuSearch from '@/components/menu/MenuSearch';
import type { SearchableMenuItem } from '@/components/menu/MenuSearch';

export async function generateStaticParams() {
  return supportedLocales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isEs = lang === 'es';

  const title = isEs
    ? 'Menú Completo | Sovrano Kitchen Newark, DE'
    : 'Full Menu | Sovrano Kitchen Newark, DE';
  const description = isEs
    ? 'Explora todas las categorías del menú de Sovrano Kitchen en Newark, DE: pizza gourmet, cheesesteaks, comida latina, desayuno y más.'
    : 'Browse every menu category at Sovrano Kitchen in Newark, DE: gourmet pizza, Philly cheesesteaks, wings, Latin food, breakfast, and more.';

  return {
    title,
    description,
    ...(IS_LAUNCHED ? {} : { robots: { index: false, follow: false } }),
    alternates: {
      canonical: `/${lang}/menu`,
      languages: {
        en: '/en/menu',
        es: '/es/menu',
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${lang}/menu`,
      siteName: 'Sovrano Kitchen',
      images: [
        {
          url: `${SITE_URL}/images/hero-pepperoni.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export default async function MenuHubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const isEs = lang === 'es';
  const dict = await getDictionary(lang as Locale);
  const menuItems = await getMenuItems();

  const seen = new Set<string>();
  const categoryThumbnails = new Map<string, string>();
  const categories: Array<{ name: string; image: string; isIcon?: boolean }> = [];
  const searchableItems: SearchableMenuItem[] = [];

  for (const item of menuItems) {
    if (!item.Category) continue;
    const itemImage =
      (item as { Image?: string; image?: string }).Image ||
      (item as { Image?: string; image?: string }).image ||
      '/images/pizza-pepperoni-wood.jpg';

    if (!categoryThumbnails.has(item.Category)) {
      categoryThumbnails.set(item.Category, itemImage);
    }

    const catSlug = categoryToSlug(item.Category);
    const catDisplay =
      (dict.categories as Record<string, string>)?.[item.Category] || item.Category;

    if (item['Product Name'] && item.Slug) {
      searchableItems.push({
        name: item['Product Name'],
        description: item.Description || '',
        price: item.Price || '',
        category: item.Category,
        categoryDisplay: catDisplay,
        categorySlug: catSlug,
        slug: item.Slug,
        image: itemImage,
      });
    }

    if (seen.has(item.Category)) continue;
    seen.add(item.Category);
    categories.push({ name: item.Category, image: itemImage });
  }

  for (const cat of categories) {
    const thumb = categoryThumbnails.get(cat.name);
    if (thumb) cat.image = thumb;
  }

  for (const cat of UPCOMING_MENU_CATEGORIES) {
    if (seen.has(cat)) continue;
    seen.add(cat);
    categories.push({
      name: cat,
      image: '/brand/logo-icon-primary.svg',
      isIcon: true,
    });
  }

  return (
    <>
      <AnnouncementBar lang={lang} />
      <Header lang={lang} dict={dict} />
      <main className="min-h-screen surface-cream py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 type-small text-stone">
            <Link href={`/${lang}`} className="hover:text-gold transition-colors">
              {dict.menu.breadcrumb_home || (isEs ? 'Inicio' : 'Home')}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-deep font-semibold">
              {dict.menu.breadcrumb_menu || (isEs ? 'Menú' : 'Menu')}
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-hairline">
            <div className="ds-section-heading max-w-2xl">
              <span className="ds-badge ds-badge-gold w-fit">
                {isEs ? `${categories.length} Categorías` : `${categories.length} Categories`}
              </span>
              <h1 className="type-h1 text-ink-deep">
                {isEs ? 'Menú Completo' : 'Full Menu'}
              </h1>
              <p className="type-body text-stone">
                {isEs
                  ? 'Elige una categoría para ver todos los platos, tamaños y detalles.'
                  : 'Choose a category to browse every dish, size option, and detail.'}
              </p>
            </div>

            <a
              href="/raggio-full-menu.pdf"
              download
              className="btn-secondary shrink-0 text-sm"
            >
              <svg aria-hidden="true" className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>{dict.menu.download_pdf}</span>
            </a>
          </div>

          <MenuSearch items={searchableItems} lang={lang} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {categories.map((cat) => {
              const slug = categoryToSlug(cat.name);
              const displayName =
                (dict.categories as Record<string, string>)?.[cat.name] || cat.name;

              return (
                <Link
                  key={cat.name}
                  href={`/${lang}/menu/${slug}`}
                  className="ds-card min-h-[104px] p-4 flex items-center gap-4 hover:-translate-y-0.5 hover:border-brand transition-all group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-border bg-bg">
                    <Image
                      src={cat.image}
                      alt={displayName}
                      fill
                      sizes="80px"
                      unoptimized={cat.isIcon}
                      className={
                        cat.isIcon
                          ? 'object-contain p-2.5'
                          : 'object-cover group-hover:scale-105 transition-transform duration-300'
                      }
                    />
                  </div>
                  <h2 className="flex-1 min-w-0 font-bold text-lg sm:text-xl text-text group-hover:text-brand transition-colors leading-snug">
                    {displayName}
                  </h2>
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
              );
            })}
          </div>
        </div>
      </main>
      <Footer dict={dict} lang={lang} />
      <ScrollToTop />
      <StickyMobileBar dict={dict} />
    </>
  );
}
