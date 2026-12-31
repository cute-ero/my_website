export interface Point {
  x: number;
  y: number;
}

// The aisle runs down the middle of the floor. Every way from desk to desk uses it.
export const AISLE = 300;

function distance(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// Where somebody stands after walking a share (0 to 1) of a route, and which points are behind.
export function standing(route: Point[], share: number) {
  const legs = route.slice(1).map((point, index) => distance(route[index], point));
  const length = legs.reduce((sum, leg) => sum + leg, 0);
  let left = length * share;
  for (const [index, leg] of legs.entries()) {
    if (left < leg) {
      const from = route[index];
      const to = route[index + 1];
      const part = left / leg;
      const here = { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
      return { here, behind: route.slice(0, index + 1), ahead: route.slice(index + 1) };
    }
    left -= leg;
  }
  return { here: route[route.length - 1], behind: route.slice(0, -1), ahead: [] };
}

function untilAisle(points: Point[]) {
  const index = points.findIndex((point) => point.x === AISLE);
  return points.slice(0, index + 1);
}

// The way on from the middle of a walk: out to the aisle, then in to the new seat.
// He never cuts through a desk, also when he is sent somewhere else half way.
export function reroute(route: Point[], share: number, wayIn: Point[]): Point[] {
  const { here, behind, ahead } = standing(route, share);
  if (here.x === AISLE) return [here, ...wayIn];
  const forward = untilAisle(ahead);
  if (forward.length > 0) return [here, ...forward, ...wayIn];
  return [here, ...untilAisle(behind.toReversed()), ...wayIn];
}
