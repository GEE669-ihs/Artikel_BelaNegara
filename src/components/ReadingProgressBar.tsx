'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function ReadingProgressBar() {
  const [completion, setCompletion] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const updateScrollCompletion = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollHeight <= 0) {
        setCompletion(0);
        return;
      }

      const progress = Math.min(
        100,
        Math.max(0, (window.scrollY / scrollHeight) * 100)
      );
      setCompletion(progress);
    };

    updateScrollCompletion();
    window.addEventListener('scroll', updateScrollCompletion, { passive: true });
    window.addEventListener('resize', updateScrollCompletion, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollCompletion);
      window.removeEventListener('resize', updateScrollCompletion);
    };
  }, [pathname]);

  return (
    <div
      className="fixed top-0 left-0 h-[3px] bg-bottle-900 z-50 pointer-events-none transition-[width] duration-150 ease-out motion-reduce:transition-none print:hidden"
      style={{ width: `${completion}%` }}
      role="progressbar"
      aria-valuenow={Math.round(completion)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Progres gulir halaman"
    />
  );
}
