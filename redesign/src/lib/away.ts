// Less than this many pixels is a trembling finger.
const ENOUGH = 6;

interface Scroll {
  top: number;
  before: number;
  // How far the page can go.
  end: number;
  // Whether something with a bar of its own is on the lower edge of the screen.
  isTaken: boolean;
}

/** Whether the links are away after a scroll: they go on the way down and come back on the way up, as
    a phone's own bar does. At both ends of the page they are always there. */
export function areAwayAfter(areAway: boolean, { top, before, end, isTaken }: Scroll): boolean {
  if (top <= ENOUGH || top >= end - ENOUGH) return false;
  if (isTaken) return true;
  if (Math.abs(top - before) < ENOUGH) return areAway;
  return top > before;
}
