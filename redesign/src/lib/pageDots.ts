// How a blog opens and closes: every letter of one page shrinks to a dot and opens as a letter of the
// other, as in DotsBox, and the boxes break into dots of their own color where they are. A layer over
// the page holds the old boxes and the letters while they change (pageDots.css).
import type { Point } from './dots';
import { sceneOf, type Letter, type Scene } from './letters';
import { playDots } from './playDots';
import { pressOf } from './press';

// As long as every other turn: `--turn-long`.
const TIME = 640;

// Where the last link was pressed, so the change can start there.
let press: Point = { x: innerWidth / 2, y: innerHeight / 2 };

let end: (() => void) | undefined;

addEventListener(
  'click',
  (event) => {
    // The second click of a double click lands on the new page, where nobody meant to press anything.
    if (end && event.detail > 1) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const link = (event.target as Element).closest('a');
    if (link) press = pressOf(event, link);
  },
  { capture: true },
);

/** The letters alone: the lines after the headings stay on their boxes. The dots of a heading on red
    keep its own color, or they would be lost there. */
function wordsOf(page: Element, layer: Element): Scene {
  const scene = sceneOf(page, layer);
  const letters = scene.letters.map((letter): Letter => {
    const isOnRed = letter.phrase instanceof Element && letter.phrase.closest('.on-red');
    return isOnRed ? { ...letter, phrase: undefined } : letter;
  });
  return { ...scene, letters, rules: [] };
}

/** Lays a copy of the page, as it is now, on the layer. It is cut off at the screen: the canvas is as tall as
    what is on the layer, and one as tall as a whole blog takes Safari half a second. */
function addCopy(page: HTMLElement, layer: HTMLElement) {
  const copy = page.cloneNode(true) as HTMLElement;
  // These would load once more.
  copy.querySelectorAll('iframe, audio').forEach((part) => part.remove());
  copy.style.top = `${-scrollY}px`;
  const old = document.createElement('div');
  old.className = 'old';
  old.append(copy);
  layer.append(old);

  const lists = copy.querySelectorAll('.scrolls');
  page.querySelectorAll('.scrolls').forEach((list, i) => (lists[i].scrollTop = list.scrollTop));
}

function addLayer(): HTMLElement {
  const layer = document.createElement('div');
  layer.className = 'page-dots';
  layer.ariaHidden = 'true';
  layer.inert = true;
  document.body.append(layer);
  return layer;
}

/** Ends the change at once, if one is on its way. */
export function endPageDots() {
  end?.();
}

/** Plays the change around `show`, which puts the next page in place. */
export function playPageDots(show: () => void) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show();
    return;
  }

  const page = document.querySelector('main')!;
  const layer = addLayer();
  const before = wordsOf(page, layer);
  addCopy(page, layer);
  show();
  const after = wordsOf(page, layer);

  const canvas = document.createElement('canvas');
  layer.append(canvas);
  page.classList.add('in-dots');
  end = () => {
    stop();
    layer.remove();
    page.classList.remove('in-dots');
    end = undefined;
  };
  const stop = playDots(canvas, before, after, press, end, TIME);
}
