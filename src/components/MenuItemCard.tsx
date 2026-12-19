'use client';

/**
 * MenuItemCard v3 — "Editorial Plate" / "Speed Order" (Stage 2)
 *
 * Drop-in: same default export, every v2 prop still accepted. New optional props:
 *   category  — website category (e.g. "Gourmet Pizza"); unlocks catalog prices, claims, plates
 *   variant   — 'auto' (default, follows the view toggle) | 'editorial' | 'list'
 *   priority  — true for the first row above the fold (eager image, fetchpriority high)
 *
 * What changed vs v2 and why
 *  1. PRICES FROM FOODTEC CATALOG. Sizes/prices resolve from src/data/foodtecCatalog.ts
 *     by SLUG (language-independent). v2 took derived ladders from sizePricing.ts.
 *  2. HONEST CHECKOUT LINK. FoodTec has no item URLs, so the CTA opens the exact FoodTec
 *     category and the card prints the FoodTec item label ("On checkout: Stromboli › Italian").
 *  3. CLAIMS FROM A LEDGER. Only evidenced craft claims render (craftClaims.ts). v2's modal
 *     hard-coded "48h Soğuk Fermente", "San Marzano Sos", "%100 Grande Peyniri" — Turkish
 *     strings on the EN/ES site, none of them evidenced except Grande.
 *  4. REAL IMAGES, RIGHT SIZE. next/image with `sizes` → AVIF/WebP at card width. v2 used
 *     <img> and shipped the 1.5–2.4 MB source PNG/JPG into a 72×72 thumbnail.
 *  5. NO WRONG PHOTOS. Blocklisted pairings never render; missing photos become a
 *     typographic plate; "representative" photos get a caption.
 *  6. NATIVE <dialog>. Focus trap, Esc, inert background and focus return for free.
 *  7. NO EMOJI UI. Emoji render differently per OS and read as cheap next to Fraunces.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { SizeVariant } from '@/data/sizePricing';
import { resolveCatalogEntry, FOODTEC_CATEGORY } from '@/data/foodtecCatalog';
import { claimsFor, type CraftClaim } from '@/data/craftClaims';
import { imageMeta, isBlocked } from '@/data/dishImages';
import { optimizeContentfulImage } from '@/lib/contentful';
import { getOrderUrl, STORE } from '@/config/ordering';
import { useMenuViewMode } from '@/hooks/useMenuViewMode';
import SizeSelector from './menu/SizeSelector';
import DishPlate from './menu/DishPlate';

type Lang = 'en' | 'es';

interface MenuItemCardProps {
  item?: {
    id?: string;
    name?: string;
    price?: string | number;
    description?: string;
    ingredients?: string[];
    image?: string;
    orderUrl?: string;
  };
  name?: string;
  price?: string | number;
  description?: string;
  ingredients?: string[];
  image?: string;
  orderUrl?: string;
  sizes?: SizeVariant[] | null;
  lang?: string;
  categorySlug?: string;
  slug?: string;
  /** NEW — website category name, e.g. "Gourmet Pizza". */
  category?: string;
  /** NEW — 'auto' follows the page's view toggle. */
  variant?: 'auto' | 'editorial' | 'list';
  /** NEW — eager-load the image (first row only). */
  priority?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dict?: any;
}

const T = {
  en: {
    order: 'Order',
    details: 'Details',
    onCheckout: 'Order Online',
    dishPage: 'Full dish page',
    close: 'Close',
    sizeFor: (n: string) => `Size for ${n}`,
    menuPrice: 'Price from our menu — confirm at checkout',
    checkoutBy: 'Made fresh in our kitchen',
    ingredients: 'On this',
    from: 'from',
  },
  es: {
    order: 'Ordenar',
    details: 'Detalles',
    onCheckout: 'Pedir Online',
    dishPage: 'Página del plato',
    close: 'Cerrar',
    sizeFor: (n: string) => `Tamaño de ${n}`,
    menuPrice: 'Precio del menú — confirme al pagar',
    checkoutBy: 'Preparado fresco en nuestra cocina',
    ingredients: 'Lleva',
    from: 'desde',
  },
};

const money = (n: number) => `$${n.toFixed(2)}`;

function toNumber(p: unknown): number {
  if (typeof p === 'number') return p;
  const n = parseFloat(String(p ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Categories where the eyebrow should read like a menu section. */
function eyebrowFor(category: string, dict?: Record<string, string>) {
  return (dict?.[category] || category || '').toUpperCase();
}

export default function MenuItemCard(props: MenuItemCardProps) {
  const lang: Lang = props.lang === 'es' ? 'es' : 'en';
  const t = T[lang];
  const [viewMode] = useMenuViewMode();
  const variant = props.variant && props.variant !== 'auto' ? props.variant : viewMode;

  const name = props.name || props.item?.name || 'Menu Item';
  const slug = (props.slug || '').toLowerCase();
  const category = props.category || '';
  const description =
    props.description ||
    props.item?.description ||
    props.dict?.menu?.default_description ||
    (lang === 'es' ? 'Preparado al momento.' : 'Made to order.');
  const ingredients = props.ingredients || props.item?.ingredients || [];

  // ---------- checkout truth ----------
  const entry = useMemo(
    () => resolveCatalogEntry(category, slug, toNumber(props.price ?? props.item?.price)),
    [category, slug, props.price, props.item?.price]
  );

  const sizes: SizeVariant[] | null = useMemo(() => {
    if (entry.sizes) return entry.sizes.map((s) => ({ ...s }));
    return props.sizes && props.sizes.length ? props.sizes : null;
  }, [entry.sizes, props.sizes]);

  const defaultIdx = useMemo(() => {
    if (!sizes) return 0;
    const i = sizes.findIndex((s) => s.id === (entry.defaultSizeId || 'lrg'));
    return i >= 0 ? i : 0;
  }, [sizes, entry.defaultSizeId]);

  const [sizeIdx, setSizeIdx] = useState(defaultIdx);
  const active = sizes ? sizes[sizeIdx] ?? sizes[0] : null;
  const unitPrice = active ? active.price : entry.price ?? toNumber(props.price ?? props.item?.price);

  const orderUrl = getOrderUrl();
  const checkoutPath = entry.foodtecItem
    ? `${FOODTEC_CATEGORY[entry.foodtecCategory]} › ${entry.foodtecItem}`
    : FOODTEC_CATEGORY[entry.foodtecCategory];

  // ---------- image ----------
  const rawImage = props.image || props.item?.image || '';
  const safeImage = rawImage && !isBlocked(slug, rawImage) ? rawImage : '';
  const meta = imageMeta(slug);
  const isLocal = safeImage.startsWith('/');
  const imageSrc = isLocal ? safeImage : optimizeContentfulImage(safeImage, { width: 800, quality: 75, format: 'webp', fit: 'fill' }) || '';
  const alt = `${name} — Sovrano Kitchen, Newark DE`;

  // ---------- claims ----------
  const claims = useMemo(() => claimsFor(category, slug), [category, slug]);

  const productUrl = props.categorySlug && slug ? `/${lang}/menu/${props.categorySlug}/${slug}` : null;

  // ---------- detail dialog ----------
  // Mounted lazily: 170 closed <dialog>s on the homepage would be pure DOM weight.
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [dialogMounted, setDialogMounted] = useState(false);
  const [wantOpen, setWantOpen] = useState(0);
  const open = () => { setDialogMounted(true); setWantOpen((n) => n + 1); };
  const close = () => dialogRef.current?.close();
  useEffect(() => {
    const d = dialogRef.current;
    if (!d || !wantOpen) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = 'hidden';
    const onClose = () => { document.documentElement.style.overflow = ''; };
    d.addEventListener('close', onClose);
    return () => d.removeEventListener('close', onClose);
  }, [wantOpen, dialogMounted]);

  const orderLabel = `${t.order}${active ? ` · ${active.label}` : ''} ${money(unitPrice)}`;
  const orderAnalytics = { 'data-dd-action-name': `order_click:${slug || name}:${active?.id ?? 'one'}` };

  const orderButton = (compact: boolean) => {
    const cls = compact
      ? 'shrink-0 inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-4 rounded-full bg-accent hover:bg-accent-hover text-text hover:text-text text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
      : 'w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-full bg-accent hover:bg-accent-hover active:scale-[0.98] text-text hover:text-text text-base font-bold tracking-wide transition-all hover:shadow-[0_10px_24px_-8px_rgba(242,102,34,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

    return (
      <a
        href={orderUrl ?? STORE.phoneHref}
        target={orderUrl ? '_blank' : undefined}
        rel={orderUrl ? 'noopener noreferrer' : undefined}
        {...orderAnalytics}
        aria-label={orderUrl ? `${orderLabel} — ${name} (${t.onCheckout}: ${checkoutPath})` : `Call to order — ${name}`}
        className={cls}
      >
        <span>{orderUrl ? (compact ? t.order : orderLabel) : (lang === 'es' ? `Llamar · ${money(unitPrice)}` : `Call to order · ${money(unitPrice)}`)}</span>
        <svg aria-hidden="true" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
        </svg>
      </a>
    );
  };

  const claimChips = (list: CraftClaim[], max: number) =>
    list.length ? (
      <ul className="flex flex-wrap gap-1.5" aria-label={lang === 'es' ? 'Detalles del oficio' : 'Craft details'}>
        {list.slice(0, max).map((c) => (
          <li
            key={c.id}
            title={c.status === 'owner-confirm' ? 'Preview only — awaiting owner confirmation' : undefined}
            className={`text-[11px] font-semibold leading-none px-2 py-1.5 rounded-md text-cream/90 bg-ink-2 border ${
              c.status === 'owner-confirm' ? 'border-dashed border-gold/60' : 'border-panel-border'
            }`}
          >
            {c.chip[lang]}
          </li>
        ))}
      </ul>
    ) : null;

  const title = () =>
    productUrl ? (
      <Link href={productUrl} className="hover:text-gold-bright transition-colors">
        {name}
      </Link>
    ) : (
      <span>{name}</span>
    );

  // ====================== SPEED ORDER (list) ======================
  const listRow = (
    <div role="listitem" className="group flex flex-wrap sm:flex-nowrap items-start sm:items-center gap-3 sm:gap-4 py-4 border-b border-panel-border/60 lg:border-panel-border">
      {productUrl ? (
        <Link
          href={productUrl}
          aria-label={`${t.details}: ${name}`}
          className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-panel-border focus-visible:outline-2 focus-visible:outline-gold"
        >
          {imageSrc ? (
            <Image src={imageSrc} alt="" fill sizes="80px" className="object-cover" unoptimized={!isLocal} />
          ) : (
            <DishPlate name={name} category={category} lang={lang} size="sm" />
          )}
        </Link>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-label={`${t.details}: ${name}`}
          className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-panel-border focus-visible:outline-2 focus-visible:outline-gold cursor-pointer"
        >
          {imageSrc ? (
            <Image src={imageSrc} alt="" fill sizes="80px" className="object-cover" unoptimized={!isLocal} />
          ) : (
            <DishPlate name={name} category={category} lang={lang} size="sm" />
          )}
        </button>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="min-w-0 truncate text-base sm:text-lg font-bold text-text">
            {title()}
          </h3>
          <span className="shrink-0 font-display text-base sm:text-lg font-bold text-text tabular-nums">{money(unitPrice)}</span>
        </div>
        <p className="line-clamp-2 text-xs sm:text-sm text-text/85 mt-0.5">{description}</p>
        {sizes && (
          <div className="mt-2 max-w-[340px]">
            <SizeSelector sizes={sizes} value={sizeIdx} onChange={setSizeIdx} lang={lang} density="compact" label={t.sizeFor(name)} />
          </div>
        )}
      </div>

      <div className="w-full sm:w-auto sm:shrink-0 flex justify-end sm:block">
        {orderButton(true)}
      </div>
    </div>
  );

  // ====================== EDITORIAL SHOWCASE (v2 Ultra-Modern) ======================
  const editorialCard = (
    <article
      role="listitem"
      className="group rounded-[24px] overflow-hidden bg-bg border border-border/75 shadow-[0_2px_12px_rgba(33,31,31,0.04)] hover:-translate-y-1.5 hover:border-brand/45 hover:shadow-[0_24px_52px_-16px_rgba(33,31,31,0.16)] transition-all duration-300 flex flex-col"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface">
        {productUrl ? (
          <Link
            href={productUrl}
            aria-label={`${t.details}: ${name}`}
            className="block w-full h-full focus-visible:outline-2 focus-visible:outline-brand"
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={alt}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                priority={!!props.priority}
                className="object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.06]"
                style={meta?.focal ? { objectPosition: meta.focal } : undefined}
                unoptimized={!isLocal}
              />
            ) : (
              <DishPlate name={name} category={category} lang={lang} />
            )}
          </Link>
        ) : (
          <button
            type="button"
            onClick={open}
            aria-label={`${t.details}: ${name}`}
            className="block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-brand"
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={alt}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                priority={!!props.priority}
                className="object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.06]"
                style={meta?.focal ? { objectPosition: meta.focal } : undefined}
                unoptimized={!isLocal}
              />
            ) : (
              <DishPlate name={name} category={category} lang={lang} />
            )}
          </button>
        )}

        {active?.inches && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-highlight text-text text-[11px] font-bold uppercase tracking-wider shadow-sm">
            {active.inches} {active.label}
          </span>
        )}
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
              {eyebrowFor(category, props.dict?.categories)}
            </p>
            <h3 className="mt-1 text-2xl leading-snug font-bold text-text">
              {title()}
            </h3>
          </div>
          <span className="shrink-0 font-display text-[26px] font-bold text-text tabular-nums">
            {money(unitPrice)}
          </span>
        </div>

        <p className="mt-3 text-base leading-relaxed text-text/90 line-clamp-2">
          {description}
        </p>

        {claims.length > 0 && (
          <div className="mt-3">{claimChips(claims, 2)}</div>
        )}

        <div className="mt-auto pt-5 space-y-3.5">
          {sizes && (
            <SizeSelector sizes={sizes} value={sizeIdx} onChange={setSizeIdx} lang={lang} label={t.sizeFor(name)} />
          )}

          {orderButton(false)}
        </div>
      </div>
    </article>
  );

  return (
    <>
      {variant === 'list' ? listRow : editorialCard}

      {dialogMounted && (
      <dialog
        ref={dialogRef}
        aria-labelledby={`dlg-${slug || name}`}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
        className="m-auto w-[min(100vw-1.5rem,68rem)] max-h-[92dvh] p-0 rounded-[var(--radius-card)] bg-bg text-text border border-border shadow-2xl backdrop:bg-text/40 backdrop:backdrop-blur-sm overflow-hidden"
      >
        <div className="grid md:grid-cols-2 md:min-h-[540px] max-h-[92dvh]">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[540px] bg-surface">
            {imageSrc ? (
              <Image src={imageSrc} alt={alt} fill sizes="(min-width:768px) 544px, 100vw" className="object-cover" unoptimized={!isLocal} />
            ) : (
              <DishPlate name={name} category={category} lang={lang} />
            )}
            {imageSrc && meta?.kind === 'representative' && meta.caption && (
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-[var(--radius-button)] bg-bg/95 border border-border text-xs font-medium text-text">{meta.caption[lang]}</span>
            )}
          </div>

          <div className="relative p-7 sm:p-10 lg:p-12 overflow-y-auto flex flex-col justify-between">
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="absolute top-5 right-5 w-11 h-11 grid place-items-center rounded-[var(--radius-button)] border border-border bg-bg text-brand hover:text-text hover:border-brand cursor-pointer transition-colors"
            >
              <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{eyebrowFor(category, props.dict?.categories)}</p>
              <div className="mt-2 pr-14 flex items-baseline justify-between gap-4">
                <h2 id={`dlg-${slug || name}`} className="type-h1 text-text">
                  {name}
                </h2>
                <span className="type-h2 text-brand tabular-nums shrink-0">{money(unitPrice)}</span>
              </div>
              <p className="mt-4 type-body text-text">{description}</p>

              {claims.length > 0 && (
                <dl className="mt-6 space-y-3">
                  {claims.map((c) => (
                    <div key={c.id} className={`pl-3.5 border-l-2 ${c.status === 'owner-confirm' ? 'border-dashed border-brand/60' : 'border-brand'}`}>
                      <dt className="text-sm font-semibold text-text">{c.chip[lang]}</dt>
                      <dd className="type-small text-brand">{c.story[lang]}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {ingredients.length > 0 && (
                <p className="mt-6 type-small text-brand">
                  <span className="font-semibold text-text">{t.ingredients}: </span>
                  {ingredients.join(' · ')}
                </p>
              )}

              {sizes && (
                <div className="mt-6">
                  <SizeSelector sizes={sizes} value={sizeIdx} onChange={setSizeIdx} lang={lang} label={t.sizeFor(name)} />
                </div>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-col gap-3">
              {orderButton(false)}
              <p className="type-small text-brand">
                {t.onCheckout}: <span className="text-text font-medium">{checkoutPath}</span> · {t.checkoutBy}
              </p>
              {entry.priceSource === 'menu-data' && <p className="text-xs text-brand">{t.menuPrice}</p>}
              {productUrl && (
                <Link href={productUrl} className="mt-1 type-small font-semibold text-brand underline underline-offset-4 decoration-brand/40 hover:text-text w-fit">
                  {t.dishPage}
                </Link>
              )}
            </div>
          </div>
        </div>
      </dialog>
      )}
    </>
  );
}
