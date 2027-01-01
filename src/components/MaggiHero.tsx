'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_COPY, SLIDES, type MaggiSlide } from '../data/slides';
import { cancelAll, decay, fadeIn, sampleKeyframes } from '../utils/motion';
import { BackgroundLayers } from './BackgroundLayers';
import { BrandLogo } from './BrandLogo';
import { HeaderActions } from './HeaderActions';
import { Navbar } from './Navbar';
import { ProductInfo } from './ProductInfo';
import { PurchaseBar } from './PurchaseBar';
import { QuickConnectBar } from './QuickConnectBar';
import { OfferShareCard } from './OfferShareCard';
import { ZomatoPromoVideo } from './ZomatoPromoVideo';
import { SplitWordStage } from './SplitWordStage';

interface ActiveTransition {
  from: number;
  next: number;
  anims: (Animation | null)[];
  colorTimer: number | null;
  doneTimer: number | null;
}

const BOWL_URLS = SLIDES.flatMap((s) => [s.smallImage, s.bigImage]);

export function MaggiHero({ onNavigate }: { onNavigate?: (to: string) => void }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [qty, setQty] = useState(2);
  const [cartCount, setCartCount] = useState(2);

  const heroRef = useRef<HTMLElement | null>(null);
  const bgARef = useRef<HTMLDivElement | null>(null);
  const bgBRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const userRef = useRef<HTMLButtonElement | null>(null);
  const cartRef = useRef<HTMLButtonElement | null>(null);
  const bloomRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const w1Ref = useRef<HTMLDivElement | null>(null);
  const w2Ref = useRef<HTMLDivElement | null>(null);
  const smallBowlRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bigBowlRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const backRef = useRef<HTMLAnchorElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const variantRef = useRef<HTMLSpanElement | null>(null);
  const specRef = useRef<HTMLParagraphElement | null>(null);
  const pillsRef = useRef<HTMLDivElement | null>(null);
  const priceRef = useRef<HTMLSpanElement | null>(null);
  const stepRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const currentSlide = SLIDES[slideIndex];

  useEffect(() => {
    const root = document.documentElement;
    const hero = heroRef.current;
    const bgA = bgARef.current;
    const bgB = bgBRef.current;
    const frame = frameRef.current;
    if (!hero || !bgA || !bgB || !frame) return;

    const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stackedMQ = window.matchMedia(
      '(max-width: 820px), (orientation: portrait) and (max-aspect-ratio: 100/115), (orientation: landscape) and (max-height: 500px)'
    );

    // Initialize background layer tokens without inline JSX styles
    bgA.style.setProperty('--bc', SLIDES[0].bgColor);
    bgB.style.setProperty('--bc', SLIDES[1].bgColor);
    root.style.setProperty('--c', SLIDES[0].bgColor);
    root.style.setProperty('--accent', SLIDES[0].accentColor);

    let cur = 0;
    let started = false;
    let disposed = false;
    let autoTimer: number | null = null;
    let loadCleanupTimer: number | null = null;
    let activeTransition: ActiveTransition | null = null;
    let loadAnims: (Animation | null)[] = [];
    let pointerState: { id: number; x: number; y: number } | null = null;
    let wheelLastEvent = 0;
    let wheelLastStep = 0;

    const getF = () => {
      const w = parseFloat(getComputedStyle(frame).width);
      return w > 0 ? w / 1440 : 1;
    };

    const setSlideVars = (slide: MaggiSlide) => {
      root.style.setProperty('--c', slide.bgColor);
      root.style.setProperty('--accent', slide.accentColor);
    };

    const setBowlVisibility = (index: number, visible: boolean) => {
      const small = smallBowlRefs.current[index];
      const big = bigBowlRefs.current[index];
      for (const el of [small, big]) {
        if (!el) continue;
        el.classList.toggle('visible', visible);
        el.classList.toggle('invisible', !visible);
      }
    };

    const clearAuto = () => {
      if (autoTimer !== null) {
        window.clearTimeout(autoTimer);
        autoTimer = null;
      }
    };

    const scheduleAuto = (delayMs: number) => {
      clearAuto();
      if (disposed || reducedMotionMQ.matches || document.hidden) return;
      autoTimer = window.setTimeout(() => {
        autoTimer = null;
        if (!disposed && !document.hidden && !reducedMotionMQ.matches) {
          go(1);
        }
      }, delayMs);
    };

    const finishActive = () => {
      if (!activeTransition) return;
      const tr = activeTransition;
      activeTransition = null;

      if (tr.colorTimer !== null) window.clearTimeout(tr.colorTimer);
      if (tr.doneTimer !== null) window.clearTimeout(tr.doneTimer);
      cancelAll(tr.anims);

      const target = SLIDES[tr.next];
      setSlideVars(target);
      setSlideIndex(tr.next);
      bgA.style.setProperty('--bc', target.bgColor);
      bgB.style.opacity = '0';

      setBowlVisibility(tr.from, false);
      setBowlVisibility(tr.next, true);
      cur = tr.next;
    };

    const go = (dir: 1 | -1) => {
      if (disposed) return;
      if (activeTransition) finishActive();
      clearAuto();

      const from = cur;
      const next = (cur + dir + SLIDES.length) % SLIDES.length;
      const slide = SLIDES[next];

      if (reducedMotionMQ.matches) {
        setBowlVisibility(from, false);
        setBowlVisibility(next, true);
        setSlideVars(slide);
        setSlideIndex(next);
        bgA.style.setProperty('--bc', slide.bgColor);
        bgB.style.opacity = '0';
        cur = next;
        return;
      }

      const oldSmall = smallBowlRefs.current[from];
      const oldBig = bigBowlRefs.current[from];
      const newSmall = smallBowlRefs.current[next];
      const newBig = bigBowlRefs.current[next];
      if (!oldSmall || !oldBig || !newSmall || !newBig) return;

      const vh = window.innerHeight;
      const f = getF();

      const oldSmallRect = oldSmall.getBoundingClientRect();
      const oldBigRect = oldBig.getBoundingClientRect();

      setBowlVisibility(next, true);
      const newSmallRect = newSmall.getBoundingClientRect();
      const newBigRect = newBig.getBoundingClientRect();

      const anims: (Animation | null)[] = [];

      // 1. Old pair leaves (280ms; big starts 15ms later)
      const leaveSpecs = [
        { el: oldSmall, rect: oldSmallRect, delay: 0, side: -50, rest: -8, tilt: -8 },
        { el: oldBig, rect: oldBigRect, delay: 15, side: 15, rest: -12, tilt: 10 },
      ];
      for (const s of leaveSpecs) {
        const out = dir > 0 ? -(s.rect.bottom + 40) : vh - s.rect.top + 40;
        const kf = sampleKeyframes(280, (_, p) => {
          const q = Math.pow(p, 1.5);
          return {
            transform: `translate(${(s.side * q).toFixed(2)}px, ${(out * q).toFixed(2)}px) rotate(${(
              s.rest +
              s.tilt * p
            ).toFixed(2)}deg)`,
          };
        });
        anims.push(
          s.el.animate(kf, {
            delay: s.delay,
            duration: 280,
            easing: 'linear',
            fill: 'both',
          })
        );
      }

      // 2. New pair arrives (750ms; small delay 120ms, big delay 150ms)
      const eCurve = decay(7.5, 0.75);
      const enterSpecs = [
        { el: newSmall, rect: newSmallRect, delay: 120, xOff: 53 * f, rest: -8, rotOff: 6 },
        { el: newBig, rect: newBigRect, delay: 150, xOff: -25 * f, rest: -12, rotOff: -8 },
      ];
      for (const s of enterSpecs) {
        const startY = dir > 0 ? vh - s.rect.top + 10 : -(s.rect.bottom + 10);
        const kf = sampleKeyframes(750, (t, p) => {
          const e = p === 1 ? 0 : eCurve(t);
          return {
            transform: `translate(${(s.xOff * e).toFixed(2)}px, ${(startY * e).toFixed(2)}px) rotate(${(
              s.rest +
              s.rotOff * e
            ).toFixed(2)}deg)`,
          };
        });
        anims.push(
          s.el.animate(kf, {
            delay: s.delay,
            duration: 750,
            easing: 'linear',
            fill: 'both',
          })
        );
      }

      // 3. Background crossfade (delay 470ms, duration 230ms)
      bgB.style.setProperty('--bc', slide.bgColor);
      anims.push(
        bgB.animate([{ opacity: 0 }, { opacity: 1 }], {
          delay: 470,
          duration: 230,
          easing: 'ease-in-out',
          fill: 'both',
        })
      );

      const colorTimer = window.setTimeout(() => {
        if (disposed) return;
        setSlideVars(slide);
        setSlideIndex(next);
        if (!reducedMotionMQ.matches) {
          for (const el of [variantRef.current, specRef.current, priceRef.current]) {
            el?.animate([{ opacity: 0.25 }, { opacity: 1 }], {
              duration: 230,
              easing: 'ease-out',
            });
          }
        }
      }, 470);

      const doneTimer = window.setTimeout(() => {
        if (disposed) return;
        finishActive();
        scheduleAuto(2000);
      }, 1030);

      activeTransition = { from, next, anims, colorTimer, doneTimer };
    };

    const runLoadSequence = () => {
      if (started || disposed) return;
      started = true;

      if (reducedMotionMQ.matches) {
        root.classList.remove('pre');
        return;
      }

      const w1 = w1Ref.current;
      const w2 = w2Ref.current;
      const smallEl = smallBowlRefs.current[0];
      const bigEl = bigBowlRefs.current[0];
      const bloomEl = bloomRef.current;
      if (!w1 || !w2 || !smallEl || !bigEl || !bloomEl) {
        root.classList.remove('pre');
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const f = getF();

      const w1Rect = w1.getBoundingClientRect();
      const w2Rect = w2.getBoundingClientRect();
      const smallRect = smallEl.getBoundingClientRect();
      const bigRect = bigEl.getBoundingClientRect();

      const anims: (Animation | null)[] = [];

      anims.push(
        bloomEl.animate(
          [
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1.06)' },
            { opacity: 0, transform: 'translate(-50%, -50%) scale(0.86)' },
          ],
          {
            delay: 0,
            duration: 260,
            easing: 'cubic-bezier(.3,.6,.3,1)',
            fill: 'both',
          }
        )
      );

      anims.push(fadeIn(logoRef.current, 167, 300, 0));

      linkRefs.current.forEach((el, i) => {
        anims.push(fadeIn(el, 233 + 67 * i, 350, 6));
      });

      const wordCurve = decay(5.5, 1.0);
      const w1Start = -w1Rect.right - 4;
      const w2Start = vw - w2Rect.left + 4;

      anims.push(
        w1.animate(
          sampleKeyframes(1000, (t, p) => {
            const e = p === 1 ? 0 : wordCurve(t);
            return { opacity: 1, transform: `translateX(${(w1Start * e).toFixed(2)}px)` };
          }),
          { delay: 233, duration: 1000, easing: 'linear', fill: 'both' }
        )
      );

      anims.push(
        w2.animate(
          sampleKeyframes(1000, (t, p) => {
            const e = p === 1 ? 0 : wordCurve(t);
            return { opacity: 1, transform: `translateX(${(w2Start * e).toFixed(2)}px)` };
          }),
          { delay: 300, duration: 1000, easing: 'linear', fill: 'both' }
        )
      );

      const slowCurve = decay(4.6, 0.9);
      const bowlSpecs = [
        { el: smallEl, rect: smallRect, delay: 400, L: 160 * f, x0: 53 * f, rest: -8, rot0: 6 },
        { el: bigEl, rect: bigRect, delay: 430, L: 60 * f, x0: -25 * f, rest: -12, rot0: -8 },
      ];
      for (const s of bowlSpecs) {
        const y0 = vh - s.rect.top + 10;
        const kf = sampleKeyframes(900, (t, p) => {
          if (p === 1) {
            return { opacity: 1, transform: `translate(0px, 0px) rotate(${s.rest}deg)` };
          }
          const sl = slowCurve(t);
          const y = (y0 - s.L) * Math.exp(-14 * t) + s.L * sl;
          const x = s.x0 * sl;
          const rot = s.rest + s.rot0 * sl;
          return {
            opacity: 1,
            transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${rot.toFixed(2)}deg)`,
          };
        });
        anims.push(
          s.el.animate(kf, {
            delay: s.delay,
            duration: 900,
            easing: 'linear',
            fill: 'both',
          })
        );
      }

      anims.push(fadeIn(paraRef.current, 567, 420, 8));
      anims.push(fadeIn(userRef.current, 700, 320, 6));
      anims.push(fadeIn(cartRef.current, 767, 320, 6));
      anims.push(fadeIn(backRef.current, 733, 420, 14));
      anims.push(fadeIn(nameRef.current, 733, 420, 14));
      anims.push(fadeIn(specRef.current, 867, 420, 14));
      anims.push(fadeIn(priceRef.current, 933, 420, 14));
      anims.push(fadeIn(pillsRef.current, 967, 420, 14));
      anims.push(fadeIn(stepRef.current, 1033, 420, 14));
      anims.push(fadeIn(ctaRef.current, 1100, 420, 14));

      loadAnims = anims;
      root.classList.remove('pre');

      loadCleanupTimer = window.setTimeout(() => {
        cancelAll(loadAnims);
        loadAnims = [];
        if (!activeTransition && !disposed) {
          scheduleAuto(2000);
        }
      }, 1600);
    };

    const preFailsafe = window.setTimeout(() => {
      root.classList.remove('pre');
    }, 5000);

    if (reducedMotionMQ.matches) {
      window.clearTimeout(preFailsafe);
      root.classList.remove('pre');
      started = true;
    } else {
      const imgsReady = Promise.all(
        BOWL_URLS.map((url) => {
          const img = new Image();
          img.src = url;
          return img.decode
            ? img.decode().catch(() => undefined)
            : new Promise<void>((res) => {
                img.onload = () => res();
                img.onerror = () => res();
              });
        })
      );
      const fontsReady =
        document.fonts && document.fonts.ready
          ? document.fonts.ready.catch(() => undefined)
          : Promise.resolve();
      const startFailsafe = new Promise<void>((res) => window.setTimeout(res, 2500));

      Promise.race([Promise.all([fontsReady, imgsReady]), startFailsafe]).then(() => {
        if (disposed) return;
        window.clearTimeout(preFailsafe);
        window.requestAnimationFrame(runLoadSequence);
      });
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearAuto();
      } else if (started && !activeTransition && !reducedMotionMQ.matches) {
        scheduleAuto(2000);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      clearAuto();
      pointerState = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerState || e.pointerId !== pointerState.id) return;
      const dx = e.clientX - pointerState.x;
      const dy = e.clientY - pointerState.y;
      pointerState = null;

      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      if (Math.max(ax, ay) > 40) {
        const delta = ax >= ay ? dx : dy;
        go(delta < 0 ? 1 : -1);
      } else if (started && !activeTransition) {
        scheduleAuto(2000);
      }
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (!pointerState || e.pointerId !== pointerState.id) return;
      pointerState = null;
      if (started && !activeTransition) scheduleAuto(2000);
    };

    const onWheel = (e: WheelEvent) => {
      if (stackedMQ.matches) return;
      e.preventDefault();
      const ax = Math.abs(e.deltaX);
      const ay = Math.abs(e.deltaY);
      if (Math.max(ax, ay) < 6) return;

      const now = performance.now();
      const quiet = now - wheelLastEvent > 380;
      const cooldown = now - wheelLastStep > 520;
      wheelLastEvent = now;

      if (quiet || cooldown) {
        wheelLastStep = now;
        const val = ax > ay ? e.deltaX : e.deltaY;
        go(val > 0 ? 1 : -1);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    hero.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);
    hero.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      disposed = true;
      window.clearTimeout(preFailsafe);
      if (loadCleanupTimer !== null) window.clearTimeout(loadCleanupTimer);
      clearAuto();
      cancelAll(loadAnims);
      if (activeTransition) {
        if (activeTransition.colorTimer !== null) window.clearTimeout(activeTransition.colorTimer);
        if (activeTransition.doneTimer !== null) window.clearTimeout(activeTransition.doneTimer);
        cancelAll(activeTransition.anims);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      hero.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      hero.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <main
      ref={heroRef}
      id="hero"
      className="mk-hero relative min-h-[100svh] md:h-[100svh] w-screen select-none overflow-y-auto md:overflow-hidden touch-pan-y"
    >
      <BackgroundLayers bgARef={bgARef} bgBRef={bgBRef} />
      <BrandLogo logoRef={logoRef} />
      <Navbar linkRefs={linkRefs} onNavigate={onNavigate} />
      <HeaderActions userRef={userRef} cartRef={cartRef} cartCount={cartCount} />

      <SplitWordStage
        bloomRef={bloomRef}
        frameRef={frameRef}
        w1Ref={w1Ref}
        w2Ref={w2Ref}
        smallBowlRefs={smallBowlRefs}
        bigBowlRefs={bigBowlRefs}
      />

      <div className="mk-lower contents">
        <QuickConnectBar />
        <p
          ref={paraRef}
          className="mk-para absolute left-[calc(58*var(--u))] top-[calc(156*var(--u))] z-10 m-0 w-[calc(236*var(--u))] text-[max(11px,calc(14*var(--u)))] font-medium leading-[1.33] text-[var(--accent)] transition-colors duration-[230ms] ease-in-out"
        >
          {HERO_COPY.paragraph}
        </p>

        <ProductInfo
          slide={currentSlide}
          backRef={backRef}
          nameRef={nameRef}
          variantRef={variantRef}
          specRef={specRef}
          pillsRef={pillsRef}
        />

        <PurchaseBar
          price={currentSlide.price}
          qty={qty}
          priceRef={priceRef}
          stepRef={stepRef}
          ctaRef={ctaRef}
          onDecrement={() => setQty((prev) => Math.max(1, prev - 1))}
          onIncrement={() => setQty((prev) => Math.min(9, prev + 1))}
          onOrder={() => setCartCount(qty)}
        />

        <OfferShareCard />
        <ZomatoPromoVideo />
      </div>
    </main>
  );
}
