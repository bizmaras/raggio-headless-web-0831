/**
 * SINGLE SOURCE OF TRUTH — ordering links and store hours.
 *
 * Reads TOAST_ORDER_URL from ./toast; when unset, all order CTAs
 * fall back to "Call to order" with the store's tel: link.
 */

import { TOAST_ORDER_URL } from './toast';

export const IS_LAUNCHED = process.env.NEXT_PUBLIC_IS_LAUNCHED === 'true';

/**
 * Returns the Toast ordering URL when NEXT_PUBLIC_TOAST_ORDER_URL is configured;
 * otherwise returns null so UI buttons fall back to STORE.phoneHref ("Call to order").
 */
export function getOrderUrl(): string | null {
  return TOAST_ORDER_URL.length > 0 ? TOAST_ORDER_URL : null;
}

export const HAS_ORDER_URL = getOrderUrl() !== null;

export const STORE = {
  phoneDisplay: '(302) 775-7777',
  phoneHref: 'tel:+13027757777',
  phoneJsonLd: '+1-302-775-7777',
  phoneDigits: '3027757777',
  address: '681 E Chestnut Hill Rd, Newark, DE 19713',
  timeZone: 'America/New_York',
  is24Hours: true,
  hoursDisplay: {
    en: 'Open 24 Hours, 7 Days a Week',
    es: 'Abierto las 24 horas, los 7 días de la semana',
  },
  hours: {
    0: { open: '00:00', close: '23:59' },
    1: { open: '00:00', close: '23:59' },
    2: { open: '00:00', close: '23:59' },
    3: { open: '00:00', close: '23:59' },
    4: { open: '00:00', close: '23:59' },
    5: { open: '00:00', close: '23:59' },
    6: { open: '00:00', close: '23:59' },
  } as Record<number, { open: string; close: string }>,
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/sovranokitchen',
  facebook: 'https://www.facebook.com/sovranokitchen',
} as const;

export const ORDER_URL = getOrderUrl() ?? '';

export const ORDER_LINKS = {
  root: ORDER_URL,
  pizza: ORDER_URL,
  catering: ORDER_URL,
  specials: ORDER_URL,
  wings: ORDER_URL,
  steaks: ORDER_URL,
  signUp: ORDER_URL,
} as const;

export type OrderLinkKey = keyof typeof ORDER_LINKS;

/** Returns true when the local store clock is within the ordering window. */
export function isOrderingOpen(now: Date = new Date()): boolean {
  if (STORE.is24Hours) return true;
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: STORE.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hh = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const mm = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd);
  const slot = STORE.hours[dayIdx];
  if (!slot) return false;
  const toMin = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5));
  const cur = hh * 60 + mm;
  return cur >= toMin(slot.open) && cur < toMin(slot.close);
}
