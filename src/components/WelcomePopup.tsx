'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { TOAST_SIGNUP_URL } from '@/config/toast';

const STORAGE_KEY = 'sovrano_welcome_seen';

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEs, setIsEs] = useState(false);
  const primaryRef = useRef<HTMLAnchorElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      /* private mode — ignore */
    }
    previousFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!TOAST_SIGNUP_URL) return;

    setIsEs(
      window.location.pathname.startsWith('/es') ||
        document.documentElement.lang === 'es'
    );

    let hasSeenPopup = false;
    try {
      hasSeenPopup = Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      /* private mode — ignore */
    }

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        previousFocusRef.current = document.activeElement as HTMLElement | null;
        setIsOpen(true);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const raf = window.requestAnimationFrame(() => {
      primaryRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!TOAST_SIGNUP_URL || !isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0e0c0a]/80 backdrop-blur-sm animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-[#1e1b17] rounded-2xl shadow-[0_0_40px_rgba(242,102,34,0.16)] border border-[#fdb813]/30 overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        {/* Left brand panel */}
        <div className="hidden md:flex md:w-[44%] bg-[#161411] relative items-center justify-center p-8 overflow-hidden border-r border-[#463f35]/60">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#f26622]/15 via-transparent to-[#fdb813]/10 z-0"
          />
          <div className="relative z-10 text-center flex flex-col items-center space-y-4">
            <div className="h-[88px] w-[80px] flex items-center justify-center">
              <Image
                src="/images/sovrano-logo.svg"
                alt="Sovrano Kitchen"
                width={80}
                height={88}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fdb813]">
              Newark, DE · Open 24/7
            </p>
            <h2 className="font-display text-3xl font-bold text-[#f4ede0] leading-tight">
              Sovrano Kitchen
            </h2>
            <p className="text-sm text-[#b9ae9c]">
              {isEs
                ? 'Cocina Gourmet · Pizza · Desayuno · Catering'
                : 'Gourmet Kitchen · Pizza · Breakfast · Pro Catering'}
            </p>
          </div>
        </div>

        {/* Right action panel */}
        <div className="w-full md:w-[56%] p-7 sm:p-10 relative flex flex-col justify-center">
          <button
            type="button"
            onClick={handleClose}
            aria-label={isEs ? 'Cerrar ventana emergente' : 'Close popup window'}
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#b9ae9c] hover:text-[#fdb813] transition-colors rounded-full hover:bg-[#2c2721] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex md:hidden justify-center mb-4">
            <div className="h-[64px] w-[59px]">
              <Image
                src="/images/sovrano-logo.svg"
                alt="Sovrano Kitchen"
                width={59}
                height={64}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="text-center md:text-left mb-7 pr-0 md:pr-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f26622] mb-2">
              {isEs ? 'Apertura Próximamente' : 'Opening Soon'}
            </p>
            <h3 id="popup-title" className="font-display text-2xl sm:text-3xl font-bold text-[#f4ede0] mb-3">
              {isEs ? 'Mantente al día con Sovrano' : 'Stay in the Loop'}
            </h3>
            <p className="text-[#b9ae9c] text-sm sm:text-base leading-relaxed">
              {isEs
                ? 'Únete a nuestra lista y entérate primero de nuestras ofertas de apertura.'
                : 'Join our list and be first to know about our opening offers.'}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              ref={primaryRef}
              href={TOAST_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="w-full min-h-[44px] py-3.5 px-6 rounded-full bg-[#f26622] hover:bg-[#fdb813] text-white hover:text-[#1e1b17] font-bold text-base text-center transition-colors shadow-[0_6px_20px_rgba(242,102,34,0.3)] flex items-center justify-center"
            >
              {isEs ? 'Unirme' : 'Join now'}
            </a>

            <button
              type="button"
              onClick={handleClose}
              className="w-full min-h-[44px] py-2 text-center text-sm text-[#b9ae9c] hover:text-[#f4ede0] transition-colors underline decoration-[#b9ae9c]/40 underline-offset-4 cursor-pointer"
            >
              {isEs ? 'Quizás más tarde' : 'Maybe later'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
