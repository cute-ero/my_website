import { PARTS, type Place } from '../showcase/pde/page.ts';

// Where the parts are crowded together on a sheet as tall as a phone, in the order of PARTS.
const CROWDED: Place[] = [
  { left: 1, top: 0, width: 98, height: 18 },
  { left: 52, top: 14, width: 47, height: 41 },
  { left: 0, top: 12, width: 72, height: 38 },
  { left: 2, top: 38, width: 36, height: 43 },
  { left: 53, top: 50, width: 46, height: 25 },
  { left: 21, top: 41, width: 43, height: 48 },
];

const COLUMNS = 2;
const ROWS = Math.ceil(PARTS.length / COLUMNS);

// The later parts set off a little after the first, and all land together.
const STAGGER = 0.3;

const mix = (from: number, to: number, share: number) => from + (to - from) * share;
const soft = (share: number) => share * share * (3 - 2 * share);

/** How far one part has come when the finger has gone this share of its way (both 0 to 1). */
export function shareOf(index: number, gone: number): number {
  const wait = (index / (PARTS.length - 1)) * STAGGER;
  return soft(Math.max(0, Math.min(1, (gone - wait) / (1 - STAGGER))));
}

/** Where a part is between the crowded sheet and a sheet of its own, which together fill the screen. */
export function placeOf(index: number, share: number): Place {
  const from = CROWDED[index];
  const width = 100 / COLUMNS;
  const height = 100 / ROWS;
  return {
    left: mix(from.left, (index % COLUMNS) * width, share),
    top: mix(from.top, Math.floor(index / COLUMNS) * height, share),
    width: mix(from.width, width, share),
    height: mix(from.height, height, share),
  };
}
