'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ReadingProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const updateScrollCompletion = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollHeight <= 0
          ? 0
          : Math.min(1, Math.max(0, window.scrollY / scrollHeight));

      el.style.transform = `scaleX(${progress})`;
      el.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollCompletion);
    };

    updateScrollCompletion();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onScrollOrResize, {
      passive: true,
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      window.visualViewport?.removeEventListener('resize', onScrollOrResize);
    };
  }, [pathname]);

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 w-full h-[3px] bg-bottle-900 z-50 pointer-events-none origin-left will-change-transform print:hidden"
      style={{ transform: 'scaleX(0)' }}
      role="progressbar"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progres gulir halaman"
    />
  );
}
