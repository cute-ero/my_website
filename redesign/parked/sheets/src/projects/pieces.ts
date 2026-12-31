// Ten pieces of paper: four ink, three red, three gold. Every picture, screen and diagram on
// the projects page is laid out with the same ten, so a click only ever moves them.
export const PIECES = ['ink1', 'ink2', 'ink3', 'ink4', 'red1', 'red2', 'red3', 'gold1', 'gold2', 'gold3'] as const;

export type Piece = (typeof PIECES)[number];

// Everything is placed on a table of this size, so it all grows and shrinks together.
export const TABLE = { wide: 120, tall: 90 };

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

export function lay(
  piece: Piece,
  x: number,
  y: number,
  wide: number,
  tall: number,
  corners: number | number[] = 3,
  turn = 0,
): Lay {
  const four = Array.isArray(corners) ? corners : [corners, corners, corners, corners];
  return { piece, x, y, wide, tall, corners: four, turn };
}

// Pieces that are not needed wait out of sight, right under a bigger one.
export function under(cover: Lay, ...pieces: Piece[]): Lay[] {
  const wide = cover.wide / 3;
  const tall = cover.tall / 3;
  return pieces.map((piece) => lay(piece, cover.x + wide, cover.y + tall, wide, tall));
}

// A real screen of the product, shown on top of a piece.
export interface Screen {
  x: number;
  y: number;
  wide: number;
  tall: number;
  corner: number;
  src: string;
  alt: string;
  // Only a video has a poster. It plays when it is pressed.
  poster?: string;
}

// A line of a diagram, as an SVG path on the table. A dashed one is only used when needed.
export interface Line {
  path: string;
  dashed?: boolean;
  bothWays?: boolean;
}

// What the middle of the page shows. The lays go from the bottom of the pile to the top.
export interface Scene {
  lays: Lay[];
  // A diagram: a name on a piece, with a few quiet words under it.
  names?: Partial<Record<Piece, [name: string, more?: string]>>;
  lines?: Line[];
  // Pieces of a diagram that are planned but not built yet.
  planned?: Piece[];
  screens?: Screen[];
  code?: string;
  // How the pieces lie while the song plays.
  playing?: Lay[];
  corners?: Piece[];
}

export interface View {
  id: string;
  name: string;
  facts: string[];
  scene: Scene;
}

export interface Project {
  id: string;
  name: string;
  detail: string;
  status: string;
  stack: string[];
  // The first link is the main one.
  links: { name: string; href: string }[];
  // The first view is the project's picture.
  views: View[];
}
