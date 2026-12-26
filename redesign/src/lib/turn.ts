import type { Place } from './place';

/** Home and the showcase turn into each other. Every other change of page is instant. */
export function isTurn(from: Place, to: Place): boolean {
  const parts = [from.part, to.part];
  return parts.includes('home') && parts.includes('showcase');
}

/** Plays the turn in turn.css around `show`, which puts the next page in place. */
export function turn(show: () => void) {
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isCalm || !('startViewTransition' in document)) {
    show();
    return;
  }

  const transition = document.startViewTransition(show);

  // While the pictures move, the browser gives no click to the page under them. So the first click
  // ends the turn, and is then given to what was pressed.
  async function passOn(event: MouseEvent) {
    if (event.target !== document.documentElement) return;
    removeEventListener('click', passOn);
    transition.skipTransition();
    await transition.finished;
    const pressed = document.elementFromPoint(event.clientX, event.clientY);
    if (pressed instanceof HTMLElement || pressed instanceof SVGElement) {
      pressed.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }
  }

  addEventListener('click', passOn);
  transition.finished.finally(() => removeEventListener('click', passOn));
}
