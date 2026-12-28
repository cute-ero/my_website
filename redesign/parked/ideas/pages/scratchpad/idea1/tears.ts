// One sheet torn three times: in two, both halves again, all quarters again. That makes eight.
// Points are percents of the sheet. Neighbors share the points of the tear between them.
type Point = [x: number, y: number];

export interface Piece {
  shape: Point[];
  // Where the title stands, and how wide it may be.
  title: { left: number; top: number; width: number };
  // Which way the piece moves apart: always outward, so the edge of the sheet never opens.
  apart: Point;
}

export const PIECES: Piece[] = [
  {
    shape: [[0, 0], [31, 0], [27.5, 21], [28.5, 29], [27, 56.5], [16, 55], [0, 58]],
    title: { left: 4.2, top: 10, width: 22 },
    apart: [-3, -1],
  },
  {
    shape: [[31, 0], [59, 0], [54.5, 27], [55.5, 34], [51, 52], [33, 53], [27, 56.5], [28.5, 29], [27.5, 21]],
    title: { left: 33.5, top: 10, width: 19 },
    apart: [-1, -1],
  },
  {
    shape: [[59, 0], [82, 0], [79, 24], [77, 41], [68, 39], [55.5, 34], [54.5, 27]],
    title: { left: 60.5, top: 10, width: 17.5 },
    apart: [1, -1],
  },
  {
    shape: [[82, 0], [100, 0], [100, 52], [88, 50], [77, 41], [79, 24]],
    title: { left: 82.5, top: 10, width: 14.5 },
    apart: [3, -1],
  },
  {
    shape: [[0, 58], [16, 55], [27, 56.5], [33, 53], [30, 74], [31, 81], [28, 100], [0, 100]],
    title: { left: 4.2, top: 67, width: 24 },
    apart: [-3, 1],
  },
  {
    shape: [[33, 53], [51, 52], [45, 100], [28, 100], [31, 81], [30, 74]],
    title: { left: 34, top: 61, width: 13.5 },
    apart: [-1, 1],
  },
  {
    shape: [[51, 52], [55.5, 34], [68, 39], [77, 41], [74, 66], [75.5, 74], [73, 100], [45, 100]],
    title: { left: 54.5, top: 50, width: 19 },
    apart: [1, 1],
  },
  {
    shape: [[77, 41], [88, 50], [100, 52], [100, 100], [73, 100], [75.5, 74], [74, 66]],
    title: { left: 77.5, top: 61, width: 19 },
    apart: [3, 1],
  },
];

export function clipOf(shape: Point[]) {
  return `polygon(${shape.map(([x, y]) => `${x}% ${y}%`).join(',')})`;
}
