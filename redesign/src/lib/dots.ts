// How one page of words becomes another: every letter shrinks to a dot, the dots drift to new places
// close by, and each opens into a new letter. It starts where the pointer pressed, and no two times
// are the same. Only the sums are here; `playDots.ts` draws them.
import type { Letter, Rule, Scene } from './letters.ts';
import { ease } from './sunMoon.ts';

export interface Point {
  x: number;
  y: number;
}

/** What one dot does: which letter it was, which it becomes, and how it gets there. */
export interface Trip {
  from: Letter;
  /** Missing when there are fewer new letters than old ones. Then the dot fades away. */
  to?: Letter;
  /** How long it waits before it starts, in milliseconds. Less than 0 when it is already on its way. */
  late: number;
  /** How far it swings out of the straight way. */
  swing: Point;
  /** The color of the dot on its way. */
  color: string;
}

// All times are in milliseconds.
const LATE = 200;
const SHRINK = 130;
const DRIFT = { start: 80, time: 380 };
const OPEN = { start: 450, time: 150 };
const RULE = { start: 260, time: 340 };

/** How long all of it takes. */
export const TIME = LATE + OPEN.start + OPEN.time;

// The most a dot swings out, counted in letters.
const SWING = 2.7;

const between = (from: number, to: number, share: number) => from + (to - from) * share;
const gap = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** How much of a step is done: 0 before it starts, 1 once it is over. */
function done(at: number, { start, time }: { start: number; time: number }): number {
  return Math.min(1, Math.max(0, (at - start) / time));
}

/** The old letter close to `goal`. A little chance is added, so it is not the same one each time. */
function closeTo(goal: Letter, letters: Iterable<Letter>): Letter {
  let best: Letter | undefined;
  let least = Infinity;
  for (const letter of letters) {
    const far = gap(letter, goal) + Math.random() * goal.width * 2;
    if (far < least) {
      best = letter;
      least = far;
    }
  }
  return best!;
}

/** Gives each heading and each group of key words one of `colors`. */
function colorPhrases(letters: Letter[], colors: string[]): Map<object, string> {
  const phrases = new Map<object, string>();
  for (const { phrase } of letters) {
    if (!phrase || phrases.has(phrase)) continue;
    phrases.set(phrase, colors[Math.floor(Math.random() * colors.length)]);
  }
  return phrases;
}

/** Finds an old letter for every new one. When the old ones run out, two new letters share one. */
export function pairUp(before: Letter[], after: Letter[], press: Point, colors: string[]): Trip[] {
  if (before.length === 0) return [];
  const free = new Set(before);
  const phrases = colorPhrases(after, colors);
  const away = before.map((letter) => gap(letter, press));
  const nearest = Math.min(...away);
  const farthest = Math.max(...away);

  function colorOf(from: Letter, to?: Letter): string {
    if (to?.phrase) return phrases.get(to.phrase)!;
    if (to) return to.color;
    return from.color;
  }

  function tripOf(from: Letter, to?: Letter): Trip {
    const wait = (gap(from, press) - nearest) / (farthest - nearest || 1);
    const angle = Math.random() * Math.PI * 2;
    const reach = between(0.3, 1, Math.random()) * SWING * from.width;
    // After a click halfway it is a dot already, so it has nothing to shrink and can leave at once.
    const headStart = from.size === 0 ? DRIFT.start : 0;
    return {
      from,
      to,
      late: (wait * 0.6 + Math.random() * 0.4) * LATE - headStart,
      swing: { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach },
      color: colorOf(from, to),
    };
  }

  // In a mixed order, or the letters at the end would only get what the first ones left.
  const goals = after.map((letter) => ({ letter, order: Math.random() })).sort((a, b) => a.order - b.order);
  const trips = goals.map(({ letter }) => {
    const from = closeTo(letter, free.size > 0 ? free : before);
    free.delete(from);
    return tripOf(from, letter);
  });
  const leftOver = [...free].map((letter) => tripOf(letter));
  return [...trips, ...leftOver];
}

/** Where a dot is after `at` milliseconds, and how much of it is a letter. */
export function letterAt({ from, to, late, swing, color }: Trip, at: number): Letter {
  const own = at - late;
  const shrunk = done(own, { start: 0, time: SHRINK });
  const drifted = ease(done(own, DRIFT));
  const opened = done(own, OPEN);
  const goal = to ?? from;
  // Nothing at both ends of the way, and most in the middle.
  const swung = 4 * drifted * (1 - drifted);

  const place = {
    x: between(from.x, goal.x, drifted) + swing.x * swung,
    y: between(from.y, goal.y, drifted) + swing.y * swung,
  };
  const radius = between(from.dot.radius, to ? to.dot.radius : 0, drifted);
  const dot = { radius, color: drifted > 0 ? color : from.dot.color };

  if (to && opened > 0) return { ...to, ...place, size: 1 - (1 - opened) ** 3, dot };
  return { ...from, ...place, size: from.size * (1 - shrunk ** 2), dot };
}

/** The lines after the headings stretch or shrink to meet the new words. */
export function rulesAt(before: Rule[], after: Rule[], at: number): Rule[] {
  const moved = ease(done(at, RULE));
  const longest = before.length > after.length ? before : after;
  return longest.map((_, i) => {
    const from = before[i]?.width ?? 0;
    const to = after[i]?.width ?? 0;
    return { ...(after[i] ?? before[i]), width: between(from, to, moved) };
  });
}

/** Everything as it looks after `at` milliseconds. */
export function sceneAt(trips: Trip[], before: Scene, after: Scene, at: number): Scene {
  return {
    letters: trips.map((trip) => letterAt(trip, at)),
    rules: rulesAt(before.rules, after.rules, at),
    ground: after.ground,
  };
}
