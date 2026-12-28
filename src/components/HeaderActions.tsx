'use client';

import type { RefObject } from 'react';

interface HeaderActionsProps {
  userRef: RefObject<HTMLButtonElement | null>;
  cartRef: RefObject<HTMLButtonElement | null>;
  cartCount: number;
}

export function HeaderActions({ userRef, cartRef, cartCount }: HeaderActionsProps) {
  return (
    <div className="mk-icons absolute right-[calc(65*var(--u))] top-[calc(43*var(--u))] z-10 flex items-center gap-[calc(15*var(--u))]">
      <button
        ref={userRef}
        type="button"
        aria-label="Account"
        className="mk-ic mk-ic-user relative flex h-[max(28px,calc(42*var(--u)))] w-[max(28px,calc(42*var(--u)))] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-[transform,background-color] duration-[250ms,230ms] hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="block h-[44%] w-[44%]"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
        </svg>
      </button>

      <button
        ref={cartRef}
        type="button"
        aria-label={`Basket, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
        className="mk-ic mk-ic-cart relative flex h-[max(28px,calc(42*var(--u)))] w-[max(28px,calc(42*var(--u)))] shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-[transform,color] duration-[250ms,230ms] hover:scale-105"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="block h-[44%] w-[44%]"
          aria-hidden="true"
        >
          <path d="M3.5 9h17l-1.6 10.2a1.5 1.5 0 0 1-1.5 1.3H6.6a1.5 1.5 0 0 1-1.5-1.3z" />
          <path d="M8 9l2.5-5M16 9l-2.5-5M9 13v4M12 13v4M15 13v4" />
        </svg>
        <span className="pointer-events-none absolute -right-[2%] -top-[2%] flex h-[max(15px,calc(15*var(--u)))] min-w-[max(15px,calc(15*var(--u)))] items-center justify-center rounded-full bg-[#E8333F] px-[3px] text-[max(11px,calc(10*var(--u)))] font-bold leading-none text-white">
          {cartCount}
        </span>
      </button>
    </div>
  );
}
