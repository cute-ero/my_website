import { lastMonth, monthsIn, PLACES } from '../places';
import type { Place } from '../places';

export interface Slab {
  place: Place;
  months: number;
  // How many slabs lie under it.
  level: number;
}

// Slabs fall in the order the jobs began. Each one lands on whatever it overlaps in time.
export function pileUp(oldestFirst: Place[]): Slab[] {
  const slabs: Slab[] = [];
  for (const place of oldestFirst) {
    const under = slabs.filter((slab) => lastMonth(slab.place) >= place.from);
    const level = Math.max(-1, ...under.map((slab) => slab.level)) + 1;
    slabs.push({ place, months: monthsIn(place), level });
  }
  return slabs;
}

export const SLABS = pileUp(PLACES);
export const FIRST_MONTH = PLACES[0].from;
export const MONTH_COUNT = Math.max(...PLACES.map(lastMonth)) - FIRST_MONTH + 1;
export const LEVEL_COUNT = Math.max(...SLABS.map((slab) => slab.level)) + 1;
