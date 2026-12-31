import { cubicOut } from 'svelte/easing';
import { prefersReducedMotion } from 'svelte/motion';

// Everything that appears or leaves after a click. Svelte skips these on the first
// load, so the page opens complete and still.
const LEAVE = 140;
const ENTER = 340;
const WAIT = 420;
const LAY = 560;
const MOVE = 760;

function timed(milliseconds: number) {
  if (prefersReducedMotion.current) return 0;
  return milliseconds;
}

// The same curve as --ease-move in tokens.css: slow start, quick middle, soft landing.
export function easeMove(t: number) {
  if (t < 0.5) return 8 * t ** 4;
  return 1 - 8 * (1 - t) ** 4;
}

// Words wait until the card has mostly landed, so they are never cut by its edge.
export function arrive(_node: Element, { wait = WAIT }: { wait?: number } = {}) {
  return { delay: timed(wait), duration: timed(ENTER), easing: cubicOut, css: (t: number) => `opacity: ${t}` };
}

export function leave(_node: Element) {
  return { duration: timed(LEAVE), css: (t: number) => `opacity: ${t}` };
}

// A picture is laid down from the bottom up.
export function lay(_node: Element, { wait = 0 }: { wait?: number } = {}) {
  return {
    delay: timed(wait),
    duration: timed(LAY),
    easing: easeMove,
    css: (t: number) => `clip-path: inset(${(1 - t) * 100}% 0 0 0)`,
  };
}

// Holds the old thing in place while the new one covers it.
export function stay(_node: Element) {
  return { duration: timed(MOVE), css: () => '' };
}

// The color of the pressed picture spreads from that picture until it fills the screen.
export function flood(node: Element, { from }: { from: Element | undefined }) {
  const screen = node.getBoundingClientRect();
  const source = from?.getBoundingClientRect() ?? screen;
  const top = source.top - screen.top;
  const right = screen.right - source.right;
  const bottom = screen.bottom - source.bottom;
  const left = source.left - screen.left;
  const corner = source.height / 6;
  return {
    duration: timed(MOVE),
    easing: easeMove,
    css: (_t: number, u: number) =>
      `clip-path: inset(${top * u}px ${right * u}px ${bottom * u}px ${left * u}px round ${corner * u}px)`,
  };
}
