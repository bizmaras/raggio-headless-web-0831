'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';

export interface SearchableMenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  categoryDisplay: string;
  categorySlug: string;
  slug: string;
  image: string;
}

interface MenuSearchProps {
  items: SearchableMenuItem[];
  lang: string;
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const QUICK_TAGS_EN = ['Pizza', 'Pupusas', 'Cheesesteak', 'Wings', 'Tacos', 'Salad'];
const QUICK_TAGS_ES = ['Pizza', 'Pupusas', 'Cheesesteak', 'Wings', 'Tacos', 'Ensalada'];

export default function MenuSearch({ items, lang }: MenuSearchProps) {
  const isEs = lang === 'es';
  const [query, setQuery] = useState('');

  const trimmed = query.trim();

  const results = useMemo(() => {
    if (trimmed.length < 2) return [];
    const tokens = normalize(trimmed).split(/\s+/).filter(Boolean);
    return items
      .filter((item) => {
        const haystack = normalize(
          `${item.name} ${item.description} ${item.category} ${item.categoryDisplay}`
        );
        return tokens.every((token) => haystack.includes(token));
      })
      .slice(0, 24);
  }, [items, trimmed]);

  const quickTags = isEs ? QUICK_TAGS_ES : QUICK_TAGS_EN;

  return (
    <div className="mb-8">
      <div className="relative max-w-2xl">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isEs
              ? 'Buscar platos, ingredientes o categorías (ej. pupusas, pepperoni, wings)...'
              : 'Search dishes, ingredients, or categories (e.g. pupusas, pepperoni, wings)...'
          }
          aria-label={isEs ? 'Buscar en el menú' : 'Search the menu'}
          className="w-full h-12 sm:h-14 pl-12 pr-12 rounded-[var(--radius-card)] bg-bg border-2 border-border focus:border-brand text-text placeholder:text-brand/75 text-sm sm:text-base font-medium shadow-sm focus:outline-none transition-colors"
        />
        {trimmed.length > 0 && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={isEs ? 'Limpiar búsqueda' : 'Clear search'}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-surface text-brand flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick search suggestions */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-brand uppercase tracking-wider mr-1">
          {isEs ? 'Populares:' : 'Popular:'}
        </span>
        {quickTags.map((tag) => {
          const active = normalize(trimmed) === normalize(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(active ? '' : tag)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-accent border-accent text-text'
                  : 'bg-bg border-border text-text hover:border-brand'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Live Results Panel */}
      {trimmed.length >= 2 && (
        <div className="mt-6 rounded-[var(--radius-card)] bg-bg border border-border p-4 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-4">
            <p className="text-sm font-semibold text-text">
              {results.length > 0
                ? isEs
                  ? `${results.length} resultados para "${trimmed}"`
                  : `${results.length} results for "${trimmed}"`
                : isEs
                  ? `No se encontraron platos para "${trimmed}"`
                  : `No dishes found for "${trimmed}"`}
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-brand hover:text-text underline cursor-pointer"
            >
              {isEs ? 'Ver categorías' : 'Back to categories'}
            </button>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((item) => (
                <Link
                  key={`${item.categorySlug}-${item.slug}`}
                  href={`/${lang}/menu/${item.categorySlug}/${item.slug}`}
                  className="group flex items-center gap-4 p-4 rounded-[var(--radius-card)] bg-surface/60 hover:bg-surface border border-border hover:border-brand transition-colors"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-border bg-bg">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs font-bold uppercase tracking-wider text-brand">
                      {item.categoryDisplay}
                    </span>
                    <p className="font-bold text-base sm:text-lg text-text group-hover:text-brand transition-colors leading-snug line-clamp-1">
                      {item.name}
                    </p>
                    {item.description && (
                      <p className="text-sm text-text/80 line-clamp-1 mt-0.5">
                        {item.description}
                      </p>
                    )}
                    {item.price && (
                      <p className="text-base font-bold text-text mt-1 tabular-nums">
                        {item.price.startsWith('$') ? item.price : `$${item.price}`}
                      </p>
                    )}
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="w-5 h-5 text-brand shrink-0 group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-brand">
              {isEs
                ? 'Prueba con palabras como Pizza, Pupusas, Tacos, Cheesesteak o Wings.'
                : 'Try searching for Pizza, Pupusas, Tacos, Cheesesteak, or Wings.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
