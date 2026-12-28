'use client';

import type { RefObject } from 'react';
import { HERO_COPY } from '../data/slides';

interface PurchaseBarProps {
  price: string;
  qty: number;
  priceRef: RefObject<HTMLSpanElement | null>;
  stepRef: RefObject<HTMLDivElement | null>;
  ctaRef: RefObject<HTMLButtonElement | null>;
  onDecrement: () => void;
  onIncrement: () => void;
  onOrder: () => void;
}

export function PurchaseBar({
  price,
  qty,
  priceRef,
  stepRef,
  ctaRef,
  onDecrement,
  onIncrement,
  onOrder,
}: PurchaseBarProps) {
  return (
    <div className="mk-buy absolute bottom-[calc(73*var(--u))] left-[calc(64*var(--u))] z-10 flex items-center">
      <span
        ref={priceRef}
        className="mk-price w-[calc(188*var(--u))] shrink-0 whitespace-nowrap text-[max(22px,calc(45*var(--u)))] font-semibold leading-none tracking-[-0.02em]"
      >
        {price}
      </span>

      <div
        ref={stepRef}
        className="mk-step flex shrink-0 items-center gap-[calc(27*var(--u))]"
      >
        <button
          type="button"
          aria-label="Fewer"
          onClick={onDecrement}
          className="mk-sb flex h-[max(24px,calc(27*var(--u)))] w-[max(24px,calc(27*var(--u)))] shrink-0 cursor-pointer items-center justify-center rounded-[calc(6*var(--u))] border-[1.5px] border-white/80 bg-transparent transition-[background-color,transform] duration-200 hover:bg-white/15 active:scale-90"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="block h-[58%] w-[58%]"
            aria-hidden="true"
          >
            <path d="M4 8h8" />
          </svg>
        </button>

        <span
          aria-live="polite"
          className="mk-qty min-w-[0.7em] text-center text-[max(14px,calc(24*var(--u)))] font-medium leading-none tabular-nums"
        >
          {qty}
        </span>

        <button
          type="button"
          aria-label="More"
          onClick={onIncrement}
          className="mk-sb flex h-[max(24px,calc(27*var(--u)))] w-[max(24px,calc(27*var(--u)))] shrink-0 cursor-pointer items-center justify-center rounded-[calc(6*var(--u))] border-[1.5px] border-white/80 bg-transparent transition-[background-color,transform] duration-200 hover:bg-white/15 active:scale-90"
        >
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="block h-[58%] w-[58%]"
            aria-hidden="true"
          >
            <path d="M4 8h8M8 4v8" />
          </svg>
        </button>
      </div>

      <button
        ref={ctaRef}
        type="button"
        onClick={onOrder}
        className="mk-cta ml-[calc(51*var(--u))] h-[max(36px,calc(47*var(--u)))] shrink-0 cursor-pointer whitespace-nowrap rounded-full border-0 bg-white px-[calc(41*var(--u))] text-[max(13px,calc(17*var(--u)))] font-semibold leading-none hover:scale-[1.04] active:scale-[0.98]"
      >
        {HERO_COPY.ctaLabel}
      </button>
    </div>
  );
}
