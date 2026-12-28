import type { RefObject } from 'react';
import { HERO_COPY } from '../data/slides';

interface BrandLogoProps {
  logoRef: RefObject<HTMLAnchorElement | null>;
}

export function BrandLogo({ logoRef }: BrandLogoProps) {
  return (
    <a
      ref={logoRef}
      href="#home"
      onClick={(e) => e.preventDefault()}
      aria-label={`${HERO_COPY.brand} home`}
      className="mk-logo absolute left-[calc(58*var(--u))] top-[calc(26*var(--u))] z-10 block h-[calc(82*var(--u))] w-[calc(215*var(--u))]"
    >
      <svg
        viewBox="0 0 215 82"
        className="block h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <g stroke="#fff" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M18 22 L11 15" />
          <path d="M35 13 L33 4" />
          <path d="M56 12 L60 3" />
          <path d="M77 17 L85 10" />
          <path d="M138 72 L131 79" />
          <path d="M160 70 L163 79" />
          <path d="M182 64 L190 70" />
        </g>
        <text
          x="4"
          y="58"
          fill="#fff"
          fontFamily="'Kaushan Script', cursive"
          fontSize="38"
          transform="rotate(-5 95 50)"
        >
          {HERO_COPY.brand}
        </text>
      </svg>
    </a>
  );
}
