import { monthsIn, PLACES } from '../places';
import type { Place } from '../places';

// One turn is one year, and January starts at the top. Every turn is one ring further out.
const MONTH_ANGLE = 30;
const RING = 32;
const SCHOOL_TURNS = 4;
const GAP = 6;
// Paper has soft corners: every shape is drawn this much smaller, with a round border on top.
export const ROUNDING = 6;
const EDGE_ANGLE = 1.5;

export const HUB = SCHOOL_TURNS * RING - ROUNDING;
export const RADIUS = (SCHOOL_TURNS + PLACES.length - 1) * RING;

export interface Arc {
  place: Place;
  middle: number;
  path: string;
}

function point(radius: number, angle: number) {
  const radians = ((angle - 90) * Math.PI) / 180;
  return `${radius * Math.cos(radians)} ${radius * Math.sin(radians)}`;
}

function draw(inner: number, outer: number, start: number, end: number) {
  let large = 0;
  if (end - start > 180) large = 1;
  return [
    `M${point(outer, start)}`,
    `A${outer} ${outer} 0 ${large} 1 ${point(outer, end)}`,
    `L${point(inner, end)}`,
    `A${inner} ${inner} 0 ${large} 0 ${point(inner, start)}`,
    'Z',
  ].join('');
}

function toArc(place: Place, index: number): Arc {
  const start = (place.from % 12) * MONTH_ANGLE;
  const end = start + monthsIn(place) * MONTH_ANGLE;
  const inner = (SCHOOL_TURNS + index) * RING + GAP + ROUNDING;
  const outer = (SCHOOL_TURNS + index + 1) * RING - ROUNDING;
  return { place, middle: (start + end) / 2, path: draw(inner, outer, start + EDGE_ANGLE, end - EDGE_ANGLE) };
}

// School is the solid middle, so it is not an arc.
export const [SCHOOL, ...JOBS] = PLACES;
export const ARCS = JOBS.map(toArc);

// Where the wheel has to stand so that `angle` faces the words on the right.
// It goes there the short way round.
export function turnTo(current: number, angle: number) {
  const difference = 90 - angle - current;
  return current + difference - 360 * Math.round(difference / 360);
}
