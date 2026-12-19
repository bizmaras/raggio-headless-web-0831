/**
 * Categories that can be toggled visible/hidden with a single flag.
 * Set `hidden: false` when Mediterranean Food is ready to launch.
 */
export const UPCOMING_CATEGORIES_CONFIG = [
  { name: 'Mediterranean Food', hidden: true },
] as const;

export const UPCOMING_MENU_CATEGORIES = UPCOMING_CATEGORIES_CONFIG
  .filter((c) => !c.hidden)
  .map((c) => c.name);

/**
 * Helper to convert category names to URL-friendly slugs
 * e.g. "Strombolis + Calzones" -> "strombolis-and-calzones"
 * e.g. "Gourmet Pizza" -> "gourmet-pizza"
 */
export function categoryToSlug(category: string): string {
  return String(category || "")
    .toLowerCase()
    .replace(/\s*\+\s*|\s*&\s*/g, "-and-")
    .replace(/[^a-z0-9\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Reverse lookup: Find original category name from URL slug
 */
export function slugToCategory(
  slug: string,
  categories: string[]
): string | undefined {
  const normSlug = (slug || "").trim().toLowerCase();
  return categories.find((cat) => categoryToSlug(cat) === normSlug);
}

/**
 * Helper to get clean product slug
 */
export function productToSlug(productName: string, rawSlug?: string): string {
  if (rawSlug && rawSlug.trim()) {
    return rawSlug.trim().toLowerCase();
  }
  return String(productName || "")
    .toLowerCase()
    .replace(/[^a-z0-9\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
