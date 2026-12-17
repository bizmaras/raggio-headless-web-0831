let activeRafId: number | null = null;
let cleanupListeners: (() => void) | null = null;

/** Returns true when the user prefers reduced motion. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Computes the combined height of the sticky header and category rail plus 16px breathing room. */
export function getStickyOffset(): number {
  if (typeof document === 'undefined') return 156;
  const header = document.querySelector('header');
  const rail = document.querySelector('[data-category-rail]') as HTMLElement | null;
  const headerH = header ? header.getBoundingClientRect().height : 80;
  const railH = rail ? rail.getBoundingClientRect().height : 64;
  return Math.round(headerH + railH + 16);
}

function stopActiveScroll() {
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  if (cleanupListeners) {
    cleanupListeners();
    cleanupListeners = null;
  }
}

/**
 * Smoothly scrolls the window to `targetY` over `duration` ms using easeOutCubic.
 * Cancels on a new call or user wheel/touch input, and jumps immediately when
 * prefers-reduced-motion is enabled.
 */
export function smoothScrollTo(targetY: number, duration = 480): void {
  if (typeof window === 'undefined') return;
  stopActiveScroll();

  const dest = Math.max(0, targetY);
  const startY = window.scrollY;
  const delta = dest - startY;

  if (prefersReducedMotion() || duration <= 0 || Math.abs(delta) < 1) {
    window.scrollTo(0, dest);
    return;
  }

  const onUserInterrupt = () => stopActiveScroll();
  window.addEventListener('wheel', onUserInterrupt, { passive: true });
  window.addEventListener('touchstart', onUserInterrupt, { passive: true });
  cleanupListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchstart', onUserInterrupt);
  };

  let startTime: number | null = null;
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (now: number) => {
    if (startTime === null) startTime = now;
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    window.scrollTo(0, startY + delta * easeOutCubic(progress));

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(step);
    } else {
      stopActiveScroll();
    }
  };

  activeRafId = window.requestAnimationFrame(step);
}
