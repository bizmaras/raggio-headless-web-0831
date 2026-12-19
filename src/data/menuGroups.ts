import { categoryToSlug } from '@/lib/slug';

export interface MenuGroupSubcategory {
  /** Exact Category value in menu data (used for slug and dictionary lookup). */
  category: string;
  /** Optional display label override (e.g. "Pizza" -> "Classic"). */
  labelOverride?: {
    en: string;
    es: string;
  };
}

export interface MenuGroup {
  id: string;
  image: string;
  title: {
    en: string;
    es: string;
  };
  subcategories: MenuGroupSubcategory[];
}

export const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'pizza',
    image: '/images/dishes/pizza-plain-cheese-pizza-luxury-8k.png',
    title: {
      en: 'Pizza',
      es: 'Pizza',
    },
    subcategories: [
      {
        category: 'Pizza',
        labelOverride: { en: 'Classic', es: 'Clásica' },
      },
      { category: 'Gourmet Pizza' },
      { category: 'Sicilian Pizza' },
      { category: 'Strombolis & Calzones' },
    ],
  },
  {
    id: 'sandwiches',
    image: '/images/dishes/cheesesteak-philly-cheesesteak-luxury-8k.png',
    title: {
      en: 'Sandwiches',
      es: 'Sándwiches',
    },
    subcategories: [
      { category: 'Cheesesteaks' },
      { category: 'Hot Sandwiches' },
      { category: 'Subs + Grinders' },
      { category: 'Fresh Burgers' },
    ],
  },
  {
    id: 'latin-kitchen',
    image: '/images/dishes/latin-tacos-luxury-8k.png',
    title: {
      en: 'Latin Kitchen',
      es: 'Cocina Latina',
    },
    subcategories: [
      { category: 'Latin Food' },
      { category: 'Quesadillas' },
    ],
  },
  {
    id: 'hot-kitchen',
    image: '/images/dishes/wings-plain-wings-luxury-8k.png',
    title: {
      en: 'Hot Kitchen',
      es: 'Cocina caliente',
    },
    subcategories: [
      { category: 'Chicken Wings' },
      { category: 'Seafood' },
      { category: 'Pasta' },
      { category: 'Complete Dinners' },
      { category: 'Breakfast' },
    ],
  },
  {
    id: 'appetizers-sides',
    image: '/images/dishes/salad-small-garden-salad-luxury-8k.png',
    title: {
      en: 'Appetizers & Sides',
      es: 'Entradas y acompañamientos',
    },
    subcategories: [
      { category: 'Appetizers' },
      { category: 'Fresh Salads' },
      { category: 'Soups' },
      { category: 'Side Orders' },
    ],
  },
  {
    id: 'drinks-desserts',
    image: '/images/dishes/dessert-strawberry-cheesecake-luxury-8k.png',
    title: {
      en: 'Drinks & Desserts',
      es: 'Bebidas y postres',
    },
    subcategories: [
      { category: 'Drinks' },
      { category: 'Desserts' },
    ],
  },
];

export function resolveSubcategoryLabel(
  sub: MenuGroupSubcategory,
  lang: string,
  categoriesDict?: Record<string, string>
): string {
  if (sub.labelOverride) {
    return lang === 'es' ? sub.labelOverride.es : sub.labelOverride.en;
  }
  return categoriesDict?.[sub.category] || sub.category;
}

export function getSubcategorySlug(sub: MenuGroupSubcategory): string {
  return categoryToSlug(sub.category);
}

export function findGroupByCategory(category: string): MenuGroup | undefined {
  const norm = categoryToSlug(category);
  return MENU_GROUPS.find((group) =>
    group.subcategories.some((sub) => categoryToSlug(sub.category) === norm)
  );
}
