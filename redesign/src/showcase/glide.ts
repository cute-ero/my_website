import { createContext } from 'svelte';

/** What leads to the next window (1) or the one before (-1), for everything inside a window. */
export const [getStep, setStep] = createContext<(way: number) => void>();

const GLIDE_TIME = 900;

// It sets off softly, and lands long and softly.
const GLIDE = 'cubic-bezier(0.4, 0, 0.1, 1)';

let last: Animation | undefined;

/** Scrolls the page to `top`. The page is there at once, and `film`, all that is on it, is seen gliding
    after it. So the browser has only one picture to move, and nothing can make it stutter. */
export function glide(film: HTMLElement, top: number) {
  // Where it is seen now, in the middle of another glide too.
  const from = film.getBoundingClientRect().top;
  last?.cancel();
  scrollTo({ top, behavior: 'instant' });

  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isCalm) return;
  const way = from - film.getBoundingClientRect().top;
  last = film.animate([{ translate: `0 ${way}px` }, { translate: '0 0' }], { duration: GLIDE_TIME, easing: GLIDE });
}
