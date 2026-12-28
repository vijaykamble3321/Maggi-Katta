'use client';

import type { MutableRefObject, RefObject } from 'react';
import { HERO_COPY, SLIDES } from '../data/slides';

interface SplitWordStageProps {
  bloomRef: RefObject<HTMLDivElement | null>;
  frameRef: RefObject<HTMLDivElement | null>;
  w1Ref: RefObject<HTMLDivElement | null>;
  w2Ref: RefObject<HTMLDivElement | null>;
  smallBowlRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  bigBowlRefs: MutableRefObject<(HTMLDivElement | null)[]>;
}

const SMALL_BG_CLASSES = [
  "bg-[url('/src/assets/images/maggi_masala_small.png')]",
  "bg-[url('/src/assets/images/maggi_cheese_small.png')]",
  "bg-[url('/src/assets/images/maggi_schezwan_small.png')]",
] as const;

const BIG_BG_CLASSES = [
  "bg-[url('/src/assets/images/maggi_masala_big.png')]",
  "bg-[url('/src/assets/images/maggi_cheese_big.png')]",
  "bg-[url('/src/assets/images/maggi_schezwan_big.png')]",
] as const;

export function SplitWordStage({
  bloomRef,
  frameRef,
  w1Ref,
  w2Ref,
  smallBowlRefs,
  bigBowlRefs,
}: SplitWordStageProps) {
  return (
    <div className="mk-stage contents">
      <div
        ref={bloomRef}
        id="bloom"
        aria-hidden="true"
        className="mk-bloom pointer-events-none absolute left-[calc(50%-43*var(--f))] top-[calc(50%-5*var(--f))] z-[1] h-[calc(840*var(--f))] w-[calc(840*var(--f))] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-[transform,opacity]"
      />

      <div
        ref={frameRef}
        id="frame"
        className="mk-frame pointer-events-none absolute left-[calc(50%-720*var(--f))] top-[calc(50%-450*var(--f))] z-[2] h-[calc(900*var(--f))] w-[calc(1440*var(--f))]"
      >
        {/* Upper-left word half behind the bowls */}
        <div
          ref={w1Ref}
          id="w1"
          className="mk-word pointer-events-none absolute left-[calc(301*var(--f))] top-[calc(150*var(--f))] z-[1] whitespace-nowrap text-[calc(276*var(--f))] font-normal uppercase leading-[0.78] text-white will-change-transform"
        >
          <i className="inline-block origin-[0_50%] scale-x-[0.835] not-italic">
            {HERO_COPY.wordTop}
          </i>
        </div>

        {/* Bowl pairs: small behind big */}
        <div className="absolute inset-0 z-[2]">
          {SLIDES.map((slide, idx) => {
            const isFirst = idx === 0;
            return (
              <div key={slide.id} className="contents">
                <div
                  ref={(el) => {
                    smallBowlRefs.current[idx] = el;
                  }}
                  role="img"
                  aria-label={slide.label}
                  className={`mk-bowl ${SMALL_BG_CLASSES[idx]} absolute left-[calc(641*var(--f))] top-[calc(185*var(--f))] z-[1] h-[calc(350*var(--f))] w-[calc(358*var(--f))] -rotate-[8deg] bg-contain bg-center bg-no-repeat will-change-transform ${
                    isFirst ? 'visible' : 'invisible'
                  }`}
                />
                <div
                  ref={(el) => {
                    bigBowlRefs.current[idx] = el;
                  }}
                  role="img"
                  aria-label={slide.label}
                  className={`mk-bowl ${BIG_BG_CLASSES[idx]} absolute left-[calc(318*var(--f))] top-[calc(282*var(--f))] z-[2] h-[calc(445*var(--f))] w-[calc(455*var(--f))] -rotate-[12deg] bg-contain bg-center bg-no-repeat will-change-transform ${
                    isFirst ? 'visible' : 'invisible'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Lower-right word half in front of the bowls */}
        <div
          ref={w2Ref}
          id="w2"
          className="mk-word pointer-events-none absolute left-[calc(733*var(--f))] top-[calc(392*var(--f))] z-[3] whitespace-nowrap text-[calc(303*var(--f))] font-normal uppercase leading-[0.78] text-white will-change-transform"
        >
          <i className="inline-block origin-[0_50%] scale-x-[0.835] not-italic">
            {HERO_COPY.wordBottom}
          </i>
        </div>
      </div>
    </div>
  );
}
