'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { TOAST_SIGNUP_URL } from '@/config/toast';
import { IS_LAUNCHED } from '@/config/ordering';
import enDict from '../../messages/en.json';
import esDict from '../../messages/es.json';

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

    queueMicrotask(() => {
      setIsEs(
        window.location.pathname.startsWith('/es') ||
          document.documentElement.lang === 'es'
      );
    });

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
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-text/40 backdrop-blur-sm animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-ink rounded-2xl shadow-[0_0_40px_rgba(242,102,34,0.16)] border border-gold/30 overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        {/* Left brand panel */}
        <div className="hidden md:flex md:w-[44%] bg-panel relative items-center justify-center p-8 overflow-hidden border-r border-panel-border/60">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-ember/15 via-transparent to-gold/10 z-0"
          />
          <div className="relative z-10 text-center flex flex-col items-center space-y-4">
            <div className="h-[80px] w-[82px] flex items-center justify-center">
              <Image
                src="/brand/logo-icon-primary.svg"
                alt="Sovrano Kitchen"
                width={82}
                height={80}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              {IS_LAUNCHED ? 'Newark, DE · Open 24/7' : 'Newark, DE'}
            </p>
            <h2 className="font-display text-3xl font-bold text-cream leading-tight">
              Sovrano Kitchen
            </h2>
            <p className="text-sm text-stone">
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
            className="absolute top-3 right-3 min-h-[44px] min-w-[44px] flex items-center justify-center text-stone hover:text-gold transition-colors rounded-full hover:bg-panel cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex md:hidden justify-center mb-4">
            <div className="h-[64px] w-[66px]">
              <Image
                src="/brand/logo-icon-primary.svg"
                alt="Sovrano Kitchen"
                width={66}
                height={64}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="text-center md:text-left mb-7 pr-0 md:pr-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold mb-2">
              {IS_LAUNCHED
                ? (isEs ? 'Abierto las 24 Horas' : 'Open 24/7')
                : 'Sovrano Kitchen · Newark, DE'}
            </p>
            <h3 id="popup-title" className="font-display text-2xl sm:text-3xl font-bold text-cream mb-3">
              {isEs ? 'Mantente al día con Sovrano' : 'Stay in the Loop'}
            </h3>
            <p className="text-stone text-sm sm:text-base leading-relaxed">
              {isEs
                ? 'Únete a nuestra lista para enterarte primero de nuestras ofertas y novedades.'
                : 'Join our list and be first to know about our latest offers and updates.'}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              ref={primaryRef}
              href={TOAST_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="w-full min-h-[44px] py-3.5 px-6 rounded-[var(--radius-button)] bg-accent hover:bg-accent-hover text-text hover:text-text font-semibold text-base text-center transition-colors flex items-center justify-center"
            >
              {isEs ? 'Unirme' : 'Join now'}
            </a>

            <button
              type="button"
              onClick={handleClose}
              className="w-full min-h-[44px] py-2 text-center text-sm text-stone hover:text-cream transition-colors underline decoration-stone/40 underline-offset-4 cursor-pointer"
            >
              {isEs ? 'Quizás más tarde' : 'Maybe later'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
