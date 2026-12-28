import type { Page } from './place';

// Three sheets of paper lie on the dark table. Every page deals them out in its own way, and
// a click moves them from one deal to the next. The lengths used here are set in Site.svelte.
export type Sheet = 'white' | 'red' | 'gold';

interface Box {
  x: string;
  y: string;
  wide: string;
  tall: string;
}

const LEFT_OF_SIDE = 'calc(var(--wide) - var(--side) - var(--gap))';
const RIGHT_OF_JOBS = 'calc(var(--jobs) + var(--gap))';

const WHOLE: Box = { x: '0px', y: '0px', wide: 'var(--wide)', tall: 'var(--tall-away)' };

// Sheets a page does not need wait under the white one.
const HIDDEN: Box = {
  x: 'calc(var(--wide) * 0.25)',
  y: 'calc(var(--tall-away) * 0.25)',
  wide: 'calc(var(--wide) * 0.5)',
  tall: 'calc(var(--tall-away) * 0.5)',
};

export const LAYOUTS: Record<Page, Record<Sheet, Box>> = {
  home: {
    white: { x: '0px', y: '0px', wide: LEFT_OF_SIDE, tall: 'var(--tall-home)' },
    red: {
      x: 'calc(var(--wide) - var(--side))',
      y: '0px',
      wide: 'var(--side)',
      tall: 'var(--red-home)',
    },
    gold: {
      x: 'calc(var(--wide) - var(--side))',
      y: 'calc(var(--red-home) + var(--gap))',
      wide: 'var(--side)',
      tall: 'calc(var(--tall-home) - var(--red-home) - var(--gap))',
    },
  },
  experience: {
    red: { x: '0px', y: '0px', wide: 'var(--jobs)', tall: 'calc(var(--tall-away) - var(--school) - var(--gap))' },
    gold: {
      x: '0px',
      y: 'calc(var(--tall-away) - var(--school))',
      wide: 'var(--jobs)',
      tall: 'var(--school)',
    },
    white: {
      x: RIGHT_OF_JOBS,
      y: '0px',
      wide: 'calc(var(--wide) - var(--jobs) - var(--gap))',
      tall: 'var(--tall-away)',
    },
  },
  projects: { white: WHOLE, red: HIDDEN, gold: HIDDEN },
  scratchpad: {
    red: { x: '0px', y: '0px', wide: 'var(--sections)', tall: 'var(--tall-away)' },
    gold: {
      x: 'calc(var(--sections) + var(--gap))',
      y: '0px',
      wide: 'var(--titles)',
      tall: 'var(--tall-away)',
    },
    white: {
      x: 'calc(var(--sections) + var(--titles) + 2 * var(--gap))',
      y: '0px',
      wide: 'calc(var(--wide) - var(--sections) - var(--titles) - 2 * var(--gap))',
      tall: 'var(--tall-away)',
    },
  },
};

export function placeOf(page: Page, sheet: Sheet) {
  const { x, y } = LAYOUTS[page][sheet];
  return `left: calc(var(--left) + ${x}); top: calc(var(--top) + ${y}); ${sizeOf(page, sheet)}`;
}

// What lies on a sheet is as big as the sheet will be once it has landed, so no words wrap
// again while it moves.
export function sizeOf(page: Page, sheet: Sheet) {
  const { wide, tall } = LAYOUTS[page][sheet];
  return `width: ${wide}; height: ${tall}`;
}
