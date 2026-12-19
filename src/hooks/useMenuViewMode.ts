'use client';

/**
 * Menu view mode — 'editorial' (large imagery, craft story) or 'list' (dense, repeat-order).
 *
 * - Hydration-safe: starts as 'editorial' to match SSR, then syncs on mount from
 *   ?view= URL param, localStorage, or mobile (<768px) default ('list').
 */
import { useCallback, useEffect, useState } from 'react';

export type MenuViewMode = 'editorial' | 'list';

const KEY = 'sovrano:menu-view';
const EVT = 'sovrano:menu-view-change';

function read(): MenuViewMode {
  if (typeof window === 'undefined') return 'editorial';
  try {
    const q = new URLSearchParams(window.location.search).get('view');
    if (q === 'list' || q === 'editorial') return q;
    const v = window.localStorage.getItem(KEY);
    if (v === 'list' || v === 'editorial') return v;
    return window.innerWidth < 768 ? 'list' : 'editorial';
  } catch {
    return 'editorial';
  }
}

export function useMenuViewMode(): [MenuViewMode, (m: MenuViewMode) => void] {
  const [mode, setModeState] = useState<MenuViewMode>('editorial');

  useEffect(() => {
    const sync = () => setModeState(read());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(EVT, sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(EVT, sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const setMode = useCallback((m: MenuViewMode) => {
    setModeState(m);
    try {
      window.localStorage.setItem(KEY, m);
      const url = new URL(window.location.href);
      if (url.searchParams.has('view')) {
        url.searchParams.set('view', m);
        window.history.replaceState(window.history.state, '', url);
      }
    } catch {
      /* private mode: in-memory only */
    }
    window.dispatchEvent(new Event(EVT));
  }, []);

  return [mode, setMode];
}
