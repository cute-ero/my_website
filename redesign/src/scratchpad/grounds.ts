import { BLOGS, FINDS, IDEAS, INTERESTING, type Section } from '../lib/notes.ts';

// Every section has its own color, on every screen, and its notes stand on it too. Ink is white in dark mode.
const GROUNDS = new Map([
  [BLOGS, 'on-ink'],
  [INTERESTING, 'on-gold'],
  [IDEAS, 'on-red'],
  [FINDS, 'on-ink'],
]);

/** The color a section stands on, as a class of base.css. */
export const groundOf = (section: Section): string => GROUNDS.get(section)!;
