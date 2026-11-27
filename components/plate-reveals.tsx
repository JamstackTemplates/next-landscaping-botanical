'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function PlateReveals() {
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-revealed', 'true');
        observer.unobserve(target);
      }
    }, { threshold: .1 });
    document.querySelectorAll('[data-reveal]:not([data-revealed]), .garden-section:not([data-revealed])')
      .forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
