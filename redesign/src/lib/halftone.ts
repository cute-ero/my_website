// How a box changes color: the old color breaks into dots, like a printed picture, and they shrink to
// nothing. It starts where the pointer pressed. Only the sums are here; `playDots.ts` draws them.
import type { Point } from './dots.ts';
import { ease } from './sunMoon.ts';

export interface Grain extends Point {
  /** How long it waits before it starts to shrink, in milliseconds. */
  late: number;
}

const LATE = 300;
const SHRINK = 340;

/** How long all of it takes. */
export const COLOR_TIME = LATE + SHRINK;

/** Dots in even rows over a box, `step` apart. The ones close to `press` go first. */
export function grainsOf(width: number, height: number, press: Point, step: number): Grain[] {
  const grains: Grain[] = [];
  for (let y = step / 2; y < height + step; y += step) {
    for (let x = step / 2; x < width + step; x += step) {
      grains.push({ x, y, late: Math.hypot(x - press.x, y - press.y) });
    }
  }

  const away = grains.map((grain) => grain.late);
  const nearest = Math.min(...away);
  const farthest = Math.max(...away);
  return grains.map((grain) => ({ ...grain, late: ((grain.late - nearest) / (farthest - nearest)) * LATE }));
}

/** How wide a dot is after `at` milliseconds. At first it is so wide that no gap is left between two. */
export function radiusAt({ late }: Grain, at: number, step: number): number {
  const done = Math.min(1, Math.max(0, (at - late) / SHRINK));
  return step * Math.SQRT1_2 * (1 - ease(done));
}
