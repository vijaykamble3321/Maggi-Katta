export function decay(k: number, T: number): (t: number) => number {
  const eT = Math.exp(-k * T);
  const denom = 1 - eT;
  return (t: number) => (Math.exp(-k * t) - eT) / denom;
}

export function sampleKeyframes(
  durationMs: number,
  buildFrame: (tSec: number, progress: number) => Keyframe
): Keyframe[] {
  const frames: Keyframe[] = [];
  const step = 20;
  for (let ms = 0; ms < durationMs; ms += step) {
    const frame = buildFrame(ms / 1000, ms / durationMs);
    frame.offset = ms / durationMs;
    frames.push(frame);
  }
  const last = buildFrame(durationMs / 1000, 1);
  last.offset = 1;
  frames.push(last);
  return frames;
}

export function fadeIn(
  el: HTMLElement | null,
  delay: number,
  duration: number,
  y = 0
): Animation | null {
  if (!el) return null;
  const keyframes: Keyframe[] = y
    ? [
        { opacity: 0, transform: `translateY(${y}px)` },
        { opacity: 1, transform: 'translateY(0px)' },
      ]
    : [{ opacity: 0 }, { opacity: 1 }];
  return el.animate(keyframes, {
    delay,
    duration,
    easing: y ? 'cubic-bezier(.2,.75,.25,1)' : 'ease-out',
    fill: 'both',
  });
}

export function cancelAll(anims: (Animation | null | undefined)[]): void {
  for (const anim of anims) {
    if (!anim) continue;
    try {
      anim.cancel();
    } catch {
      // Ignore animations already detached
    }
  }
}
