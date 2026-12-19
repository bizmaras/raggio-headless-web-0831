import { MetadataRoute } from 'next';
import { getMenuItems } from '@/lib/menu';
import { categoryToSlug, productToSlug } from '@/lib/slug';
import { SITE_URL } from '@/lib/site';
import { IS_LAUNCHED } from '@/config/ordering';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!IS_LAUNCHED) {
    return [];
  }
  const now = new Date();
  const menuItems = await getMenuItems();
  const categories = Array.from(new Set(menuItems.map((item) => item.Category))).filter(Boolean);

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/es`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          es: `${SITE_URL}/es`,
        },
      },
    },
    {
      url: `${SITE_URL}/en/menu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/en/menu`,
          es: `${SITE_URL}/es/menu`,
        },
      },
    },
    {
      url: `${SITE_URL}/es/menu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/en/menu`,
          es: `${SITE_URL}/es/menu`,
        },
      },
    },
  ];

  for (const category of categories) {
    const categorySlug = categoryToSlug(category);
    const languages = {
      en: `${SITE_URL}/en/menu/${categorySlug}`,
      es: `${SITE_URL}/es/menu/${categorySlug}`,
    };
    entries.push(
      {
        url: languages.en,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: languages.es,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: { languages },
      },
    );
  }

  for (const item of menuItems) {
    const categorySlug = categoryToSlug(item.Category);
    const itemSlug = productToSlug(item['Product Name'], item.Slug);
    const languages = {
      en: `${SITE_URL}/en/menu/${categorySlug}/${itemSlug}`,
      es: `${SITE_URL}/es/menu/${categorySlug}/${itemSlug}`,
    };
    entries.push(
      {
        url: languages.en,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: { languages },
      },
      {
        url: languages.es,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: { languages },
      },
    );
  }

  return entries;
}