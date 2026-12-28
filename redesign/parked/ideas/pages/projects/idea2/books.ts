import type { ProjectId } from '../../../lib/content';

// How each book stands on the shelf. Thickness and height are shares of the shelf, in percent.
// The ground is the color its cover is printed on.
export const BOOKS: Record<ProjectId, { ground: 'ink' | 'red' | 'gold'; thick: number; tall: number }> = {
  breader: { ground: 'ink', thick: 6.6, tall: 100 },
  jello: { ground: 'red', thick: 5.6, tall: 93 },
  dodo: { ground: 'gold', thick: 5, tall: 97 },
  paribelle: { ground: 'red', thick: 5.6, tall: 90 },
  spoin: { ground: 'ink', thick: 4.6, tall: 95 },
  anchor8: { ground: 'gold', thick: 4.8, tall: 87 },
  trippinator: { ground: 'ink', thick: 4.6, tall: 92 },
  'notch-clipboard': { ground: 'red', thick: 5, tall: 98 },
};

// What is left of the shelf for an open cover once all eight spines and seven gaps stand on it.
const SPINES = Object.values(BOOKS).reduce((sum, book) => sum + book.thick, 0);
export const COVER_WIDTH = `calc(${100 - SPINES}cqw - 7 * var(--gap))`;
