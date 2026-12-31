// The sums of what goes round on home: the facts of a name, and the wheel of names.

/** One step back, or one on. */
export type By = -1 | 1;

/** One step from a place, where the last is followed by the first. */
export function stepRound(place: number, by: By, count: number): number {
  return (place + by + count) % count;
}

/** How far it is from one place to another, the shorter way round. */
export function shorterWay(from: number, to: number, count: number): number {
  const steps = to - from;
  const rounds = Math.round(steps / count);
  return steps - rounds * count;
}

// A wheel that is let go rolls on for so many milliseconds of its last speed, and over so many names at most.
const ROLL_ON = 160;
const MOST = 3;
// A finger that has not moved for so long, in milliseconds, holds the wheel and does not throw it.
const HELD = 80;

/** How many names a wheel rolls on. The speed is in names a millisecond, and `rested` how long ago that was. */
export function rollOn(speed: number, rested: number): number {
  if (rested > HELD) return 0;
  const names = speed * ROLL_ON;
  return Math.min(MOST, Math.max(-MOST, names));
}
