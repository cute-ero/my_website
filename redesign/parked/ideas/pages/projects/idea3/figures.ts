import type { ProjectId } from '../../../lib/content';

// Ten pieces of paper: four ink, three red, three gold. Every project is cut from the same
// ten, so a click only ever moves them. No piece changes color, none is added or hidden.
export const PIECES = ['ink1', 'ink2', 'ink3', 'ink4', 'red1', 'red2', 'red3', 'gold1', 'gold2', 'gold3'] as const;

export type Piece = (typeof PIECES)[number];

// Where one piece lies, in units of a 120 by 90 table.
export interface Lay {
  piece: Piece;
  x: number;
  y: number;
  wide: number;
  tall: number;
  // Top left, top right, bottom right, bottom left.
  corners: number[];
  turn: number;
}

export const TABLE = { wide: 120, tall: 90 };

function lay(piece: Piece, x: number, y: number, wide: number, tall: number, corners: number | number[], turn = 0): Lay {
  const four = Array.isArray(corners) ? corners : [corners, corners, corners, corners];
  return { piece, x, y, wide, tall, corners: four, turn };
}

// Each list goes from the bottom of the pile to the top.
export const FIGURES: Record<ProjectId, Lay[]> = {
  // An open book. One word is lit, the way Breader lights up what you read.
  breader: [
    lay('red1', 7, 18, 53, 62, [4, 16, 0, 5]),
    lay('red2', 60, 18, 53, 62, [16, 4, 5, 0]),
    lay('gold3', 12, 71.5, 96, 3.5, 1.7),
    lay('gold1', 12, 12, 47, 56, [2, 20, 1, 2]),
    lay('gold2', 61, 12, 47, 56, [20, 2, 2, 1]),
    lay('ink1', 21, 29, 25, 6, 3),
    lay('ink2', 21, 42, 30, 6, 3),
    lay('ink3', 74, 29, 25, 6, 3),
    lay('ink4', 69, 42, 12, 6, 3),
    lay('red3', 85, 42, 14, 6, 3),
  ],
  // Six keys and four black ones.
  jello: [
    lay('gold1', 7, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('red1', 24.9, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('gold2', 42.8, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('red2', 60.7, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('gold3', 78.6, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('red3', 96.5, 14, 16.5, 62, [3, 3, 7, 7]),
    lay('ink1', 18.2, 14, 12, 36, [2, 2, 5, 5]),
    lay('ink2', 36.1, 14, 12, 36, [2, 2, 5, 5]),
    lay('ink3', 54, 14, 12, 36, [2, 2, 5, 5]),
    lay('ink4', 89.8, 14, 12, 36, [2, 2, 5, 5]),
  ],
  dodo: [
    lay('red2', 46, 68, 6, 19, [0, 0, 3, 3]),
    lay('red3', 61, 68, 6, 19, [0, 0, 3, 3]),
    lay('ink3', 12, 30, 26, 14, [1, 14, 4, 13], 14),
    lay('ink4', 13, 43, 24, 13, [1, 13, 4, 12], -8),
    lay('red1', 74, 9, 27, 14, [2, 8, 2, 2]),
    lay('gold1', 91, 9, 16, 24, [3, 12, 12, 1]),
    lay('ink1', 26, 32, 58, 42, [26, 12, 23, 24]),
    lay('ink2', 58, 3, 26, 56, [13, 13, 8, 8]),
    lay('gold2', 36, 41, 30, 21, [2, 14, 14, 14]),
    lay('gold3', 71, 11, 6, 6, 3),
  ],
  // A girl in a kurta.
  paribelle: [
    lay('ink3', 49, 66, 9, 22, [0, 0, 4, 4]),
    lay('ink4', 62, 66, 9, 22, [0, 0, 4, 4]),
    lay('ink1', 50.5, 5, 19, 19, 9.5),
    lay('ink2', 63, 1, 11, 11, 5.5),
    lay('red3', 27, 23, 66, 12, 6),
    lay('red1', 35, 36, 50, 38, [25, 25, 3, 3]),
    lay('red2', 45, 23, 30, 30, [6, 6, 2, 2]),
    lay('gold1', 35, 64, 50, 5, 0),
    lay('gold2', 58, 23, 4, 18, [0, 0, 2, 2]),
    lay('gold3', 45, 45, 30, 4, 0),
  ],
  // A hand of cards to learn from.
  spoin: [
    lay('red2', 18.4, 19.5, 34, 56, 6, -34),
    lay('red3', 67.6, 19.5, 34, 56, 6, 34),
    lay('ink1', 30.1, 13.9, 34, 56, 6, -17),
    lay('gold1', 55.9, 13.9, 34, 56, 6, 17),
    lay('red1', 41, 8, 38, 66, 7),
    lay('gold2', 46, 13, 28, 28, 4),
    lay('ink2', 53, 20, 14, 14, 7),
    lay('ink3', 46, 48, 28, 5, 2.5),
    lay('ink4', 46, 57, 17, 5, 2.5),
    lay('gold3', 67, 57, 7, 5, 2.5),
  ],
  // An anchor with an 8 for its ring.
  anchor8: [
    lay('ink1', 55.5, 36, 9, 46, 4),
    lay('ink2', 21, 59, 42, 10, 5, 40),
    lay('ink3', 57, 59, 42, 10, 5, -40),
    lay('gold3', 38, 45, 44, 8, 4),
    lay('red1', 50, 1, 20, 20, 10),
    lay('red2', 48, 17, 24, 24, 12),
    lay('gold1', 56, 7, 8, 8, 4),
    lay('gold2', 55, 24, 10, 10, 5),
    lay('ink4', 49, 66, 22, 22, 11),
    lay('red3', 56, 73, 8, 8, 4),
  ],
  // The sound itself.
  trippinator: [
    lay('ink1', 6, 35, 8, 20, 4),
    lay('red1', 17.1, 24, 8, 42, 4),
    lay('gold1', 28.2, 33, 8, 24, 4),
    lay('ink2', 39.3, 14, 8, 62, 4),
    lay('red2', 50.4, 26, 8, 38, 4),
    lay('gold2', 61.5, 6, 8, 78, 4),
    lay('ink3', 72.6, 20, 8, 50, 4),
    lay('red3', 83.7, 11, 8, 68, 4),
    lay('gold3', 94.8, 28, 8, 34, 4),
    lay('ink4', 105.9, 37, 8, 16, 4),
  ],
  // A clipboard with four copies on it, the newest in red.
  'notch-clipboard': [
    lay('ink1', 30, 8, 60, 78, 9),
    lay('red1', 45, 3, 30, 11, [5, 5, 3, 3]),
    lay('red2', 38, 21, 44, 12, 4),
    lay('gold1', 38, 37, 44, 12, 4),
    lay('gold2', 38, 53, 44, 12, 4),
    lay('gold3', 38, 69, 44, 12, 4),
    lay('ink2', 43, 41, 26, 4, 2),
    lay('ink3', 43, 57, 32, 4, 2),
    lay('ink4', 43, 73, 20, 4, 2),
    lay('red3', 56, 0, 8, 8, 4),
  ],
};
