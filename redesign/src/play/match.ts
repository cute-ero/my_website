import { HOLES, WRONG, type Hole } from '../showcase/pde/part.ts';

const MM = 25.4;

// What the real check lets pass, in millimetres.
export const ALLOWED = 0.8;

// The holes in the machine's file. One is a quarter of an inch too low.
export const FILE_HOLES: Hole[] = HOLES.with(WRONG, { x: HOLES[WRONG].x, y: HOLES[WRONG].y + 0.25 });

/** How far a hole in the file is from where the drawing has it, in millimetres. */
export function offBy(drawn: Hole, inFile: Hole): number {
  return Math.hypot(inFile.x - drawn.x, inFile.y - drawn.y) * MM;
}

/** Which holes of the file are not where the drawing has them. */
export function wrongIn(file: Hole[]): number[] {
  return HOLES.map((_, i) => i).filter((i) => offBy(HOLES[i], file[i]) > ALLOWED);
}
