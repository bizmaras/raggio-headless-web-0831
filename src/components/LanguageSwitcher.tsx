'use client';

import { usePathname, useRouter } from 'next/navigation';

interface LanguageSwitcherProps {
  currentLang: string;
}

export default function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const pathname = usePathname() || '';
  const router = useRouter();

  const handleSwitch = (newLang: string) => {
    if (newLang === currentLang) return;

    // Replace the /en or /es prefix in current URL
    const segments = pathname.split('/');
    if (segments[1] === 'en' || segments[1] === 'es') {
      segments[1] = newLang;
      router.push(segments.join('/') || `/${newLang}`);
    } else {
      router.push(`/${newLang}${pathname}`);
    }
  };

  return (
    <div className="inline-flex items-center p-0.5 sm:p-1 rounded-xl bg-parchment border border-hairline text-xs font-bold text-cocoa shadow-inner">
      <button
        type="button"
        onClick={() => handleSwitch('en')}
        aria-label="Switch to English"
        className={`inline-flex items-center justify-center min-h-[44px] min-w-[34px] sm:min-w-[44px] px-1.5 sm:px-2.5 rounded-[var(--radius-button)] transition-all cursor-pointer ${
          currentLang === 'en'
            ? 'bg-bg text-brand border border-brand font-semibold'
            : 'text-text hover:text-brand hover:bg-bg/70'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSwitch('es')}
        aria-label="Cambiar a Español"
        className={`inline-flex items-center justify-center min-h-[44px] min-w-[34px] sm:min-w-[44px] px-1.5 sm:px-2.5 rounded-[var(--radius-button)] transition-all cursor-pointer ${
          currentLang === 'es'
            ? 'bg-bg text-brand border border-brand font-semibold'
            : 'text-text hover:text-brand hover:bg-bg/70'
        }`}
      >
        ES
      </button>
    </div>
  );
}
