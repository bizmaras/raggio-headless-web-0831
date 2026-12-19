'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallAppButtonProps {
  className?: string;
  children?: React.ReactNode;
  lang?: string;
}

export default function InstallAppButton({ className = '', children, lang }: InstallAppButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [, setIsInstallable] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isChromeIOS, setIsChromeIOS] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Detect locale
  const activeLang = lang || (typeof window !== 'undefined' && window.location.pathname.startsWith('/es') ? 'es' : 'en');
  const isEs = activeLang === 'es';
  const isTr = activeLang === 'tr' || (typeof window !== 'undefined' && (navigator.language?.toLowerCase().startsWith('tr') || document.documentElement.lang === 'tr'));

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handler);

    const ua = window.navigator.userAgent;
    const isIosDevice = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIosDevice) {
      queueMicrotask(() => {
        setIsIOS(true);
        setIsInstallable(true);
        if (/crios/i.test(ua)) {
          setIsChromeIOS(true);
        }
      });
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  // Bulletproof body scroll lock for iOS Safari & Android when modal opens
  useEffect(() => {
    if (!showModal) return;

    const scrollY = window.scrollY;
    const originalPosition = document.body.style.position;
    const originalTop = document.body.style.top;
    const originalWidth = document.body.style.width;
    const originalOverflow = document.body.style.overflow;

    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.position = originalPosition;
      document.body.style.top = originalTop;
      document.body.style.width = originalWidth;
      document.body.style.overflow = originalOverflow;
      window.scrollTo(0, scrollY);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showModal]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setIsInstallable(false);
        }
        setDeferredPrompt(null);
      } catch {
        setShowModal(true);
      }
    } else {
      setShowModal(true);
    }
  };

  const modalContent = showModal && mounted ? (
    <div
      style={{ zIndex: 99999999 }}
      className="fixed inset-0 z-[99999999] flex items-center justify-center bg-text/40 backdrop-blur-sm p-4 pb-12 sm:p-6 overflow-y-auto pointer-events-auto"
      onClick={() => setShowModal(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Install Sovrano Kitchen App Guide"
    >
      <div
        className="surface-milk bg-panel border border-hairline rounded-3xl p-6 sm:p-7 max-w-sm sm:max-w-md w-full shadow-2xl relative text-left my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setShowModal(false)}
          aria-label={isTr ? 'Kapat' : isEs ? 'Cerrar' : 'Close'}
          className="absolute top-4 right-4 text-stone hover:text-ink-deep w-8 h-8 flex items-center justify-center rounded-full bg-parchment border border-hairline hover:border-ember cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* App Branding */}
        <div className="flex items-center gap-3.5 mb-5 pr-8">
          <div className="w-12 h-12 rounded-2xl border border-hairline bg-milk p-1 flex items-center justify-center shadow-sm shrink-0 overflow-hidden">
            <img src="/icons/icon-192.png" alt="Sovrano Kitchen Logo" className="w-full h-full object-contain rounded-xl" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-ink-deep text-base leading-tight">Sovrano Kitchen App</h3>
              <span className="ds-badge ds-badge-gold text-[10px]">
                PWA
              </span>
            </div>
            <p className="text-xs text-stone font-medium mt-0.5">
              {isTr ? 'Kurulum Rehberi (3 Kolay Adım)' : isEs ? 'Guía de Instalación (3 Pasos)' : 'Installation Guide (3 Simple Steps)'}
            </p>
          </div>
        </div>

        {/* Steps container */}
        {isIOS ? (
          <div className="space-y-3 text-xs text-stone leading-relaxed">
            <p className="text-cream font-semibold text-xs sm:text-sm">
              {isChromeIOS
                ? (isTr
                    ? "iPhone'da Google Chrome ile yüklemek için:"
                    : isEs
                    ? 'Para instalar en Chrome en iPhone o iPad:'
                    : 'To install via Chrome on your iPhone or iPad:')
                : (isTr
                    ? "iPhone veya iPad'inize Safari ile yüklemek için:"
                    : isEs
                    ? 'Para instalar en Safari en su iPhone o iPad:'
                    : 'To install via Safari on your iPhone or iPad:')}
            </p>

            {/* Step 1 */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-surface border border-border text-text">
              <div className="w-7 h-7 rounded-lg bg-gold-wash border border-hairline flex items-center justify-center shrink-0 text-ink-deep font-bold text-xs">
                1
              </div>
              <div className="pt-0.5 leading-snug">
                {isChromeIOS ? (
                  isTr ? (
                    <>
                      En üstteki adres çubuğunun sağındaki <strong className="text-ink-deep">Paylaş</strong> simgesine veya en sağ alttaki <strong className="text-ink-deep">[ ··· ]</strong> menüsüne dokunun:
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Paylaş
                      </span>
                    </>
                  ) : isEs ? (
                    <>
                      Toque el icono <strong className="text-ink-deep">Compartir</strong> a la derecha de la barra superior o el menú <strong className="text-ink-deep">[ ··· ]</strong> abajo:
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Compartir
                      </span>
                    </>
                  ) : (
                    <>
                      Tap the <strong className="text-ink-deep">Share</strong> icon at the top right of address bar (or the <strong className="text-ink-deep">[ ··· ]</strong> menu at bottom right):
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Share
                      </span>
                    </>
                  )
                ) : (
                  isTr ? (
                    <>
                      Safari ekranının en altındaki <strong className="text-ink-deep">Paylaş</strong> simgesine dokunun:
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Paylaş
                      </span>
                    </>
                  ) : isEs ? (
                    <>
                      Toque el botón <strong className="text-ink-deep">Compartir</strong> en la barra inferior de Safari:
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Compartir
                      </span>
                    </>
                  ) : (
                    <>
                      Tap the <strong className="text-ink-deep">Share</strong> button in Safari&apos;s bottom toolbar:
                      <span className="inline-flex items-center gap-1 ml-1.5 px-2 py-0.5 rounded bg-parchment text-ink-deep font-semibold align-middle border border-hairline">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        Share
                      </span>
                    </>
                  )
                )}
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-surface border border-border text-text">
              <div className="w-7 h-7 rounded-lg bg-gold-wash border border-hairline flex items-center justify-center shrink-0 text-ink-deep font-bold text-xs">
                2
              </div>
              <div className="pt-0.5 leading-snug">
                {isTr ? (
                  <>
                    Açılan menüde aşağı kaydırıp <strong className="text-ink-deep">&quot;Ana Ekrana Ekle&quot;</strong> seçeneğini seçin.
                  </>
                ) : isEs ? (
                  <>
                    Desplácese y seleccione <strong className="text-ink-deep">&quot;Agregar a pantalla de inicio&quot;</strong>.
                  </>
                ) : (
                  <>
                    Scroll down and tap <strong className="text-ink-deep">&quot;Add to Home Screen&quot;</strong>.
                  </>
                )}
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-surface border border-border text-text">
              <div className="w-7 h-7 rounded-lg bg-gold-wash border border-hairline flex items-center justify-center shrink-0 text-ink-deep font-bold text-xs">
                3
              </div>
              <div className="pt-0.5 leading-snug">
                {isTr ? (
                  <>
                    Sağ üst köşedeki <strong className="text-ink-deep">&quot;Ekle&quot;</strong> butonuna basın. Sovrano Kitchen App ana ekranınıza eklendi!
                  </>
                ) : isEs ? (
                  <>
                    Toque <strong className="text-ink-deep">&quot;Agregar&quot;</strong> en la esquina superior. ¡Disfrute su App!
                  </>
                ) : (
                  <>
                    Tap <strong className="text-ink-deep">&quot;Add&quot;</strong> in top right. Enjoy full-screen VIP ordering!
                  </>
                )}
              </div>
            </div>

            {/* Visual Pointer Hint */}
            <div className="pt-2 pb-1 flex items-center justify-center gap-2 text-ink-deep text-[11px] font-semibold animate-pulse">
              <span>{isChromeIOS ? '⬆️' : '⬇️'}</span>
              <span>
                {isChromeIOS
                  ? (isTr
                      ? "Ekranın üstündeki Paylaş veya en sağ alttaki [ ··· ] simgesine dokunun"
                      : isEs
                      ? "Toque Compartir arriba o [ ··· ] abajo a la derecha"
                      : "Tap Share at top right or [ ··· ] at bottom right")
                  : (isTr
                      ? "Safari'nin en alt çubuğundaki Paylaş butonuna dokunun"
                      : isEs
                      ? "Toque el icono Compartir en la barra de Safari abajo"
                      : "Tap the Share icon at the bottom of Safari")}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs text-stone leading-relaxed">
            <p className="text-cream font-semibold text-xs sm:text-sm">
              {isTr
                ? 'Google Chrome veya Microsoft Edge:'
                : isEs
                ? 'En Google Chrome o Microsoft Edge:'
                : 'In Google Chrome or Microsoft Edge:'}
            </p>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-surface border border-border text-text">
              <div className="w-7 h-7 rounded-lg bg-gold-wash border border-hairline flex items-center justify-center shrink-0 text-ink-deep font-bold text-xs">
                1
              </div>
              <div className="pt-0.5 leading-snug">
                {isTr ? (
                  <>Adres çubuğundaki <strong className="text-ink-deep">&quot;Uygulamayı Yükle&quot;</strong> simgesine tıklayın.</>
                ) : isEs ? (
                  <>Haga clic en el icono <strong className="text-ink-deep">&quot;Instalar aplicación&quot;</strong> en la barra de direcciones.</>
                ) : (
                  <>Click the <strong className="text-ink-deep">&quot;Install App&quot;</strong> icon in your browser address bar.</>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-surface border border-border text-text">
              <div className="w-7 h-7 rounded-lg bg-gold-wash border border-hairline flex items-center justify-center shrink-0 text-ink-deep font-bold text-xs">
                2
              </div>
              <div className="pt-0.5 leading-snug">
                {isTr ? (
                  <>Çıkan onay penceresinde <strong className="text-ink-deep">&quot;Yükle&quot;</strong> butonuna basın.</>
                ) : isEs ? (
                  <>Haga clic en <strong className="text-ink-deep">&quot;Instalar&quot;</strong> para confirmar.</>
                ) : (
                  <>Click <strong className="text-ink-deep">&quot;Install&quot;</strong> to confirm.</>
                )}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowModal(false)}
          className="mt-6 w-full btn-primary text-xs uppercase tracking-wider"
        >
          {isTr ? 'Anladım, Kapat' : isEs ? 'Entendido, Cerrar' : 'Got It, Close'}
        </button>
      </div>
    </div>
  ) : null;

  const buttonLabel = isTr ? 'Uygulamayı Yükle' : isEs ? 'Instalar App' : 'Install App';

  return (
    <>
      {children ? (
        <div onClick={handleInstallClick} className={`inline-block cursor-pointer ${className}`}>
          {children}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label="Install Sovrano Kitchen App"
          className={'inline-flex items-center gap-2 bg-panel border border-gold/60 text-gold-bright hover:bg-gold hover:text-ink font-bold text-xs px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm active:scale-95 ' + className}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>{buttonLabel}</span>
        </button>
      )}

      {mounted && typeof document !== 'undefined' && modalContent
        ? createPortal(modalContent, document.body)
        : null}
    </>
  );
}
