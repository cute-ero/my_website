// The rules of the LLM gateway, as they are in the real one: a call waits for a free seat, and every
// answer says how much of the provider's limit is left, which gives a seat more or halves them.
export const START_SEATS = 20;
export const MIN_SEATS = 4;
export const MAX_SEATS = 500;
export const GROW_ABOVE = 0.3;
export const CUT_BELOW = 0.1;

// After a cut the next ones are ignored for a while: calls already running report the same low
// number. The real one waits 10 seconds, and this page goes ten times as fast.
export const CUT_PAUSE = 1;

/** The seats after an answer that says this share of the limit is left. */
export function seatsAfter(seats: number, left: number, areAllTaken: boolean, sinceCut: number): number {
  if (left < CUT_BELOW) {
    if (sinceCut < CUT_PAUSE) return seats;
    return Math.max(MIN_SEATS, Math.floor(seats / 2));
  }
  if (left > GROW_ABOVE && areAllTaken) return Math.min(MAX_SEATS, seats + 1);
  return seats;
}
