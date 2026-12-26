// An example page, drawn for this site: six parts crowded together, as they are on a real sheet.
// Places are shares of the page, from 0 to 100.
export interface Place {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DrawnPart {
  name: string;
  // Its own small sheet, and the lines on it.
  size: [number, number];
  lines: string;
  holes: [number, number][];
  place: Place;
}

export const PARTS: DrawnPart[] = [
  {
    name: 'Beam',
    size: [120, 30],
    lines: 'M4 6H116V26H4ZM4 10H116M4 22H116M4 1V4M116 1V4M4 2.5H116',
    holes: [
      [12, 14],
      [12, 18],
      [108, 14],
      [108, 18],
    ],
    place: { left: 4, top: 5, width: 60, height: 19 },
  },
  {
    name: 'Plate',
    size: [50, 66],
    lines: 'M12 10H36L46 20V62H12ZM6 10V62M4 10H9M4 62H9',
    holes: [
      [20, 22],
      [37, 24],
      [20, 52],
      [37, 52],
    ],
    place: { left: 68, top: 5, width: 28, height: 43 },
  },
  {
    name: 'Brace',
    size: [80, 60],
    lines: 'M6 48L62 6L72 18L16 58ZM12 53L67 12',
    holes: [
      [18, 48],
      [60, 16],
    ],
    place: { left: 4, top: 27, width: 36, height: 36 },
  },
  {
    name: 'Angle',
    size: [40, 60],
    lines: 'M6 6H14V46H34V54H6ZM22 6V40M20 6H25M20 40H25',
    holes: [
      [10, 16],
      [10, 30],
      [26, 50],
    ],
    place: { left: 43, top: 27, width: 22, height: 36 },
  },
  {
    name: 'Clip',
    size: [70, 44],
    lines: 'M6 6H56V22L46 38H6ZM6 42H46M6 40V44M46 40V44',
    holes: [
      [16, 14],
      [16, 28],
      [34, 14],
    ],
    place: { left: 5, top: 66, width: 32, height: 29 },
  },
  {
    name: 'Column',
    size: [60, 70],
    lines: 'M22 4H38V58H22ZM26 4V58M34 4V58M10 58H50V66H10Z',
    holes: [
      [16, 62],
      [44, 62],
    ],
    place: { left: 41, top: 65, width: 25, height: 31 },
  },
];

const [COLUMNS, ROWS, GAP] = [3, 2, 3];

/** Where a part stands once it has a place of its own. */
export function placeAlone(index: number): Place {
  const width = (100 - GAP * (COLUMNS - 1)) / COLUMNS;
  const height = (100 - GAP * (ROWS - 1)) / ROWS;
  const [column, row] = [index % COLUMNS, Math.floor(index / COLUMNS)];
  return { left: column * (width + GAP), top: row * (height + GAP), width, height };
}
