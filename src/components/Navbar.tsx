'use client';

import type { MutableRefObject } from 'react';
import { NAV_ITEMS } from '../data/slides';

interface NavbarProps {
  linkRefs: MutableRefObject<(HTMLAnchorElement | null)[]>;
  onNavigate?: (to: string) => void;
}

export function Navbar({ linkRefs, onNavigate }: NavbarProps) {
  return (
    <nav
      aria-label="Main"
      className="mk-links absolute left-[calc(50%-3*var(--u))] top-[calc(63*var(--u))] z-10 flex -translate-x-1/2 -translate-y-1/2 flex-row items-center gap-[calc(46*var(--u))] whitespace-nowrap text-[max(12px,calc(17.5*var(--u)))] font-medium tracking-[-0.01em]"
    >
      {NAV_ITEMS.map((item, idx) => (
        <a
          key={item.label}
          ref={(el) => {
            linkRefs.current[idx] = el;
          }}
          href={item.href}
          onClick={(e) => {
            e.preventDefault();
            if (item.label === 'Story' && onNavigate) {
              onNavigate('/story');
            } else if (item.label === 'Menu' && onNavigate) {
              onNavigate('/menu');
            }
          }}
          className="flex min-h-[24px] min-w-[24px] items-center justify-center py-1 text-center transition-opacity duration-200 hover:opacity-75"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
