import type { RefObject } from 'react';
import { HERO_COPY, PILLS, type MaggiSlide } from '../data/slides';

interface ProductInfoProps {
  slide: MaggiSlide;
  backRef: RefObject<HTMLAnchorElement | null>;
  nameRef: RefObject<HTMLHeadingElement | null>;
  variantRef: RefObject<HTMLSpanElement | null>;
  specRef: RefObject<HTMLParagraphElement | null>;
  pillsRef: RefObject<HTMLDivElement | null>;
}

export function ProductInfo({
  slide,
  backRef,
  nameRef,
  variantRef,
  specRef,
  pillsRef,
}: ProductInfoProps) {
  return (
    <div className="mk-info absolute bottom-[calc(68*var(--u))] left-[calc(100vw-360*var(--u))] z-10 w-[calc(330*var(--u))]">
      <a
        ref={backRef}
        href="#menu"
        onClick={(e) => e.preventDefault()}
        className="mk-back mb-[calc(12*var(--u)-6px)] -mt-[6px] inline-flex min-h-[24px] min-w-[32px] items-center justify-start text-[max(11px,calc(11*var(--u)))] font-medium opacity-90 transition-opacity duration-200 hover:opacity-100"
      >
        {HERO_COPY.backLabel}
      </a>

      <h1
        ref={nameRef}
        className="mk-name m-0 text-[max(20px,calc(38*var(--u)))] font-medium leading-[1.13] tracking-[-0.02em]"
      >
        <span className="block">{HERO_COPY.titlePrefix}</span>
        <span ref={variantRef} className="block">
          {slide.variant}
        </span>
      </h1>

      <p
        ref={specRef}
        className="mk-spec mb-0 mt-[calc(12*var(--u))] whitespace-nowrap text-[max(11px,calc(15.3*var(--u)))] font-medium"
      >
        {slide.spec}
      </p>

      <div
        ref={pillsRef}
        className="mk-pills mt-[calc(14*var(--u))] flex flex-wrap gap-[calc(11*var(--u))]"
      >
        {PILLS.map((pill) => (
          <span
            key={pill}
            className="mk-pill inline-flex min-h-[24px] items-center justify-center whitespace-nowrap rounded-full border border-white/75 px-[calc(16*var(--u))] py-[calc(6*var(--u))] text-[max(11px,calc(14*var(--u)))] font-medium leading-none"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}
