'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function MobileNav({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <details key={pathname} className="mobile-nav lg:hidden">
    <summary aria-label="Menu">
      <svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h11" stroke="currentColor" fill="none" /></svg>
    </summary>
    <div className="mobile-nav-panel">{children}</div>
  </details>;
}
