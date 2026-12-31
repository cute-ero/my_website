import { JOBS, NOW, SCHOOL } from '../../lib/content';

export type Place = (typeof JOBS)[number] | typeof SCHOOL;
export type PlaceId = Place['id'];

// Everywhere Anubhav has worked or studied, in the order it began.
export const PLACES: Place[] = [...JOBS, SCHOOL].sort((a, b) => a.from - b.from);

export function placeOf(id: PlaceId) {
  return PLACES.find((place) => place.id === id) ?? PLACES[0];
}

export function lastMonth(place: Place) {
  return place.to ?? NOW;
}

export function monthsIn(place: Place) {
  return lastMonth(place) - place.from + 1;
}
