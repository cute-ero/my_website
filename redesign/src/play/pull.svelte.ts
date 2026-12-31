import { cubicOut } from 'svelte/easing';
import { Tween } from 'svelte/motion';
import { learn } from './Hint.svelte';

const MS = 640;

// The share of the width the finger goes for all of it, and what is enough to go on by itself.
const REACH = 0.7;
const ENOUGH = 0.2;

/** Something a finger pulls sideways from one end to the other. Let go, it goes on to the nearer end. */
export class Pull {
  width = $state(0);
  isDone = $state(false);

  #gone = new Tween(0, { easing: cubicOut });
  #calm = matchMedia('(prefers-reduced-motion: reduce)');
  #startX: number | undefined;
  #moved = 0;
  #word: string;

  /** The word is the one on its arrow, which goes away once it was done. */
  constructor(word: string) {
    this.#word = word;
  }

  /** How far it is, from 0 to 1. */
  get gone() {
    return this.#gone.current;
  }

  down = (event: PointerEvent) => {
    if (!event.isPrimary) return;
    this.#startX = event.clientX;
    this.#moved = 0;
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
  };

  move = (event: PointerEvent) => {
    if (this.#startX === undefined) return;
    this.#moved = Math.min(1, Math.abs(event.clientX - this.#startX) / (this.width * REACH));
    this.#gone.set(this.isDone ? 1 - this.#moved : this.#moved, { duration: 0 });
  };

  // Also when the phone takes the finger for scrolling the page.
  release = () => {
    if (this.#startX === undefined) return;
    this.#startX = undefined;
    if (this.#moved > ENOUGH) this.#turn();
    this.#land();
  };

  // A tap, or a key, does all of it. The click after a swipe with a mouse is no tap.
  click = () => {
    if (this.#moved > 0.02) {
      this.#moved = 0;
      return;
    }
    this.#turn();
    this.#land();
  };

  #turn() {
    learn(this.#word);
    this.isDone = !this.isDone;
  }

  #land() {
    const left = Math.abs(Number(this.isDone) - this.gone);
    this.#gone.set(Number(this.isDone), { duration: this.#calm.matches ? 0 : MS * Math.sqrt(left) });
  }
}
