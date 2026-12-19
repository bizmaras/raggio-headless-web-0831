const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sovranokitchen.com').trim();

/** Canonical site URL without www or trailing slash. */
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '') || 'https://sovranokitchen.com';
