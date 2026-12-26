// An example part, drawn for this page: a steel plate 8 wide and 1'-0 long, with a cut corner and
// four holes. Everything is in inches from its top left corner.
export const PLATE = { width: 8, height: 12, corner: 1.5 };
export const HOLE_ACROSS = 13 / 16;

export interface Hole {
  x: number;
  y: number;
}

export const HOLES: Hole[] = [
  { x: 2, y: 3 },
  { x: 6, y: 3 },
  { x: 2, y: 9 },
  { x: 6, y: 9 },
];

// The one hole the wrong machine file has 1/8 too low.
export const WRONG = 3;

export type Look = 'plain' | 'read' | 'good' | 'wrong' | 'hard' | 'scan' | 'scanGood' | 'waiting' | 'confirmed';

export interface Check {
  name: string;
  value: string;
  result: string;
}

const CHECKS: Check[] = [
  { name: 'Size', value: '1/2 x 8 x 1-0', result: 'Pass' },
  { name: 'Holes', value: '4 of 4', result: 'Pass' },
  { name: 'Cut', value: '1 1/2 x 1 1/2', result: 'Pass' },
  { name: 'Outline', value: 'Same', result: 'Pass' },
];

// What is different from a part where everything passes.
const CHANGED: Partial<Record<Look, Check>> = {
  wrong: { name: 'Holes', value: '9, file 9 1/8', result: 'Fail' },
  hard: { name: 'Cut', value: 'Not read', result: 'Review' },
  waiting: { name: 'Cut', value: '1 1/2 x 1 1/2', result: 'Waiting' },
  confirmed: { name: 'Cut', value: '1 1/2 x 1 1/2', result: 'Confirmed' },
};

const UNCHECKED: Look[] = ['plain', 'read', 'scan'];

/** What the comparing says about the part, line by line. Nothing before it is compared. */
export function checksOf(look: Look): Check[] {
  if (UNCHECKED.includes(look)) return CHECKS.map((check) => ({ ...check, value: '', result: '' }));
  const changed = CHANGED[look];
  return CHECKS.map((check) => (check.name === changed?.name ? changed : check));
}
