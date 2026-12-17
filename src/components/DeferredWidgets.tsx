'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

const AIChatBot = dynamic(() => import('./AIChatBot'), { ssr: false });
const CHAT_ENABLED = process.env.NEXT_PUBLIC_CHAT_ENABLED === 'true';
// WelcomePopup removed in Step 1 — replaced by <AnnouncementBar /> (no data capture, no confirmshaming).

export default function DeferredWidgets() {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (!CHAT_ENABLED) return;
    // Defer mounting heavy interactive widgets until the browser main thread is idle
    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        const handle = (window as any).requestIdleCallback(
          () => setShouldMount(true),
          { timeout: 2500 }
        );
        return () => (window as any).cancelIdleCallback(handle);
      } else {
        const timer = setTimeout(() => setShouldMount(true), 1500);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  if (!CHAT_ENABLED || !shouldMount) return null;

  return (
    <>
      <AIChatBot />
    </>
  );
}
