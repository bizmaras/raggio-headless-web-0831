'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Info, Users, X } from 'lucide-react';
import { STORE } from '@/config/ordering';
import { getStickyOffset, smoothScrollTo } from '@/lib/smoothScroll';

interface CateringItemCardProps {
  name: string;
  desc?: string;
  half?: string | number;
  full?: string | number;
  servesHalf?: string;
  servesFull?: string;
  halfLabel?: string;
  fullLabel?: string;
  lang?: string;
}

const parsePrice = (v?: string | number): number =>
  typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/[^0-9.]/g, '')) || 0;

export default function CateringItemCard({
  name,
  desc,
  half,
  full,
  servesHalf = '8–10',
  servesFull = '15–20',
  halfLabel = 'HALF',
  fullLabel = 'FULL',
  lang,
}: CateringItemCardProps) {
  const es = lang ? lang === 'es' : halfLabel === 'MEDIANO';
  const t = es
    ? {
        serves: 'Sirve',
        guests: 'personas',
        details: 'Detalles',
        quote: 'Pedir cotización',
        call: `Llamar ${STORE.phoneDisplay}`,
        close: 'Cerrar',
        tray: 'Tamaño de bandeja',
        via: 'Preparado fresco al momento en nuestra cocina de Newark, DE.',
        fallback: 'Preparado al momento para eventos, oficinas y reuniones.',
      }
    : {
        serves: 'Serves',
        guests: 'guests',
        details: 'Details',
        quote: 'Request quote',
        call: `Call ${STORE.phoneDisplay}`,
        close: 'Close',
        tray: 'Tray size',
        via: 'Prepared fresh to order in our Newark, DE kitchen.',
        fallback: 'Prepared fresh to order for events, offices, and gatherings.',
      };

  const options = [
    { id: 'half', label: halfLabel, price: parsePrice(half), serves: servesHalf },
    { id: 'full', label: fullLabel, price: parsePrice(full), serves: servesFull },
  ].filter((o) => o.price > 0 || o.id === 'half' || o.id === 'full');

  const [sel, setSel] = useState(options.length > 1 ? 1 : 0);
  const chosen = options[sel] ?? options[0];

  const ref = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [openTick, setOpenTick] = useState(0);

  useEffect(() => {
    if (openTick && ref.current && !ref.current.open) ref.current.showModal();
  }, [openTick, mounted]);

  const scrollToQuote = () => {
    if (ref.current?.open) ref.current.close();
    const target = document.getElementById('catering-quote');
    if (target) {
      const offset = getStickyOffset();
      const top = target.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(top - offset);
    }
  };

  const optionGrid = (size: 'card' | 'dialog') => (
    <div role="radiogroup" aria-label={`${t.tray} — ${name}`} className="grid grid-cols-2 gap-2">
      {options.map((o, i) => {
        const on = i === sel;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setSel(i)}
            className={`relative text-left rounded-[var(--radius-button)] border px-3 ${
              size === 'card' ? 'py-2.5' : 'py-3'
            } transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-brand ${
              on
                ? 'border-brand bg-surface text-text shadow-xs'
                : 'border-border bg-bg text-text hover:border-brand/60'
            }`}
          >
            <span className="flex items-center justify-between gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
                {o.label}
              </span>
              {on && <Check className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />}
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-text tabular-nums">
              <Users className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />
              <span>{o.serves}</span>
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <article className="group h-full flex flex-col rounded-[var(--radius-card)] bg-bg border border-border hover:border-brand hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 p-5">
        <div className="mb-3">
          <h4 className="type-h4 text-text group-hover:text-brand transition-colors">
            {name}
          </h4>
          <p className="mt-1.5 type-small text-text/80 line-clamp-2">
            {desc || t.fallback}
          </p>
        </div>

        <div className="mt-auto space-y-4 pt-2">
          {optionGrid('card')}

          <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMounted(true);
                setOpenTick((n) => n + 1);
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 rounded-[var(--radius-button)] text-xs font-semibold text-brand hover:bg-surface transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.details}</span>
            </button>

            <button
              type="button"
              onClick={scrollToQuote}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-[var(--radius-button)] bg-accent hover:bg-accent-hover text-text text-xs font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              <span>{t.quote}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      {mounted && (
        <dialog
          ref={ref}
          onClick={(e) => {
            if (e.target === ref.current) ref.current?.close();
          }}
          className="m-auto w-[min(100vw-1.5rem,36rem)] p-0 rounded-[var(--radius-card)] bg-bg text-text border border-border shadow-xl backdrop:bg-text/40 backdrop:backdrop-blur-sm"
        >
          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label={t.close}
              className="absolute top-4 right-4 w-10 h-10 grid place-items-center rounded-[var(--radius-button)] border border-border text-brand hover:text-text hover:bg-surface cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
              {chosen ? `${chosen.label} · ${t.serves} ${chosen.serves} ${t.guests}` : t.tray}
            </span>
            <h3 className="mt-1 pr-12 type-h2 text-text">{name}</h3>
            <p className="mt-2 type-body text-text">{desc || t.fallback}</p>
            <div className="mt-6">{optionGrid('dialog')}</div>
            <p className="mt-4 type-small text-brand">{t.via}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={scrollToQuote} className="btn-primary flex-1 !px-5 whitespace-nowrap">
                {t.quote}
              </button>
              <a href={STORE.phoneHref} className="btn-secondary flex-1 !px-5 text-center whitespace-nowrap">
                {t.call}
              </a>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
