import { prefersReducedMotion } from 'svelte/motion';

/** For what comes and goes under a box of changing words, so it does that while they are dots. The
    delay is in milliseconds. */
export function fadeAfter(delay: number) {
  if (prefersReducedMotion.current) return { duration: 0 };
  return { delay, duration: 130 };
}
