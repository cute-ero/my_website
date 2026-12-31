// Reads the letters of a page off the screen, so they can be drawn on a canvas in the same places.

/** One letter: where it is and how it looks. All places are in pixels from the corner of the box. */
export interface Letter {
  text: string;
  /** The middle of the letter. */
  x: number;
  y: number;
  /** How far under its middle the line it stands on is. */
  foot: number;
  width: number;
  font: string;
  color: string;
  /** The heading or the key words it is part of, if any. */
  phrase?: object;
  /** 1 is the whole letter, 0 is only a dot. */
  size: number;
  dot: { radius: number; color: string };
}

/** The line after a heading, from where the words end to the edge of the box. */
export interface Rule {
  right: number;
  bottom: number;
  width: number;
  height: number;
  color: string;
}

export interface Scene {
  letters: Letter[];
  rules: Rule[];
  /** The color of the box. */
  ground: string;
}

// How big the dot of a letter is, next to the width of that letter.
const DOT = 0.2;
const KEY_DOT = 0.29;

/** The part of the screen where the words of `parent` can be seen: inside its own list, if it is in one. */
function seenOf(parent: Element, page: Element) {
  const { top, bottom } = (parent.closest('.scrolls') ?? page).getBoundingClientRect();
  return { top: Math.max(top, 0), bottom: Math.min(bottom, innerHeight) };
}

function lettersOf(page: Element, corner: DOMRect): Letter[] {
  const letters: Letter[] = [];
  const paint = document.createElement('canvas').getContext('2d')!;
  const texts = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  const range = document.createRange();

  while (texts.nextNode()) {
    const node = texts.currentNode as Text;
    const parent = node.parentElement!;
    const seen = seenOf(parent, page);
    const place = parent.getBoundingClientRect();
    if (place.bottom < seen.top || place.top > seen.bottom || parent.matches('.unseen')) continue;
    const { fontWeight, fontSize, fontFamily, color } = getComputedStyle(parent);
    const phrase = parent.closest('h1, h2, strong') ?? undefined;
    const font = `${fontWeight} ${fontSize} ${fontFamily}`;
    paint.font = font;
    // The browser rounds this to the pixels of the screen, so the same is done here.
    const rise = Math.round(paint.measureText('x').fontBoundingBoxAscent * devicePixelRatio) / devicePixelRatio;

    for (const { 0: text, index } of node.data.matchAll(/\S/g)) {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      const { left, top, width, height } = range.getBoundingClientRect();
      // What is scrolled out of sight is not drawn.
      if (top + height > seen.bottom + height / 2 || top < seen.top - height / 2) continue;
      letters.push({
        text,
        x: left + width / 2 - corner.left,
        y: top + height / 2 - corner.top,
        foot: rise - height / 2,
        width,
        font,
        color,
        phrase,
        size: 1,
        dot: { radius: width * (phrase ? KEY_DOT : DOT), color },
      });
    }
  }
  return letters;
}

function rulesOf(page: Element, corner: DOMRect, letters: Letter[]): Rule[] {
  return [...page.querySelectorAll('.heading')].flatMap((heading) => {
    const { width, height, backgroundColor } = getComputedStyle(heading, '::after');
    const first = letters.find((letter) => letter.phrase === heading.firstElementChild);
    // It has been scrolled out of sight.
    if (!first) return [];
    return {
      right: heading.getBoundingClientRect().right - corner.left,
      bottom: first.y + first.foot,
      width: parseFloat(width),
      height: parseFloat(height),
      color: backgroundColor,
    };
  });
}

/** Everything written on `page`, placed from the corner of `box`. */
export function sceneOf(page: Element, box: Element): Scene {
  const corner = box.getBoundingClientRect();
  const letters = lettersOf(page, corner);
  return { letters, rules: rulesOf(page, corner, letters), ground: getComputedStyle(box).backgroundColor };
}
