import type { RefObject } from 'react';

interface BackgroundLayersProps {
  bgARef: RefObject<HTMLDivElement | null>;
  bgBRef: RefObject<HTMLDivElement | null>;
}

export function BackgroundLayers({ bgARef, bgBRef }: BackgroundLayersProps) {
  return (
    <>
      <div
        ref={bgARef}
        id="bgA"
        className="mk-bg pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      />
      <div
        ref={bgBRef}
        id="bgB"
        className="mk-bg pointer-events-none absolute inset-0 z-0 opacity-0 will-change-[opacity]"
        aria-hidden="true"
      />
    </>
  );
}
