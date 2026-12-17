'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const AIChatBot = dynamic(() => import('./AIChatBot'), { ssr: false });
const CHAT_ENABLED = process.env.NEXT_PUBLIC_CHAT_ENABLED === 'true';

export default function DeferredWidgets() {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (!CHAT_ENABLED || typeof window === 'undefined') return;

    // Capture early mascot clicks before idle mount completes
    const onEarlyOpen = () => {
      window.__sovranoPendingOpenChat = true;
      setShouldMount(true);
    };
    window.addEventListener('sovrano:open-chat', onEarlyOpen);

    // Defer mounting heavy interactive widgets until the browser main thread is idle
    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let cleanupIdle: (() => void) | undefined;
    if (idleWin.requestIdleCallback && idleWin.cancelIdleCallback) {
      const handle = idleWin.requestIdleCallback(
        () => setShouldMount(true),
        { timeout: 2500 }
      );
      cleanupIdle = () => idleWin.cancelIdleCallback?.(handle);
    } else {
      const timer = setTimeout(() => setShouldMount(true), 1500);
      cleanupIdle = () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('sovrano:open-chat', onEarlyOpen);
      cleanupIdle?.();
    };
  }, []);

  if (!CHAT_ENABLED || !shouldMount) return null;

  return <AIChatBot />;
}
