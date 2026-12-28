import { cubicOut } from 'svelte/easing';
import { prefersReducedMotion } from 'svelte/motion';

// Everything that appears or leaves after a click. Svelte skips these on the first
// load, so the page opens complete and still.
const LEAVE = 140;
const ENTER = 340;
const LAND = 420;

function timed(milliseconds: number) {
  if (prefersReducedMotion.current) return 0;
  return milliseconds;
}

// Words wait until their sheet has mostly landed, so they are never cut by its edge.
export function arrive(_node: Element, { wait = LAND }: { wait?: number } = {}) {
  return { delay: timed(wait), duration: timed(ENTER), easing: cubicOut, css: (t: number) => `opacity: ${t}` };
}

export function leave(_node: Element) {
  return { duration: timed(LEAVE), css: (t: number) => `opacity: ${t}` };
}
