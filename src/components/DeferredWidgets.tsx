'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { TOAST_SIGNUP_URL } from '@/config/toast';

const AIChatBot = dynamic(() => import('./AIChatBot'), { ssr: false });
const WelcomePopup = dynamic(() => import('./WelcomePopup'), { ssr: false });
const CHAT_ENABLED = process.env.NEXT_PUBLIC_CHAT_ENABLED === 'true';
const SIGNUP_ENABLED = TOAST_SIGNUP_URL.length > 0;

export default function DeferredWidgets() {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (!CHAT_ENABLED && !SIGNUP_ENABLED) return;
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

  if ((!CHAT_ENABLED && !SIGNUP_ENABLED) || !shouldMount) return null;

  return (
    <>
      {CHAT_ENABLED && <AIChatBot />}
      {SIGNUP_ENABLED && <WelcomePopup />}
    </>
  );
}
