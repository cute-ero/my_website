// A sheet folded along a straight line that runs at 45 degrees. Every point on that line has the
// same x + y, so one number, `at`, says where the crease is.
type Point = [x: number, y: number];

// The part of a shape on one side of the crease.
function cut(shape: Point[], at: number, side: 'near' | 'far') {
  const isKept = ([x, y]: Point) => (side === 'near' ? x + y <= at : x + y >= at);
  const kept: Point[] = [];
  shape.forEach((point, index) => {
    const next = shape[(index + 1) % shape.length];
    if (isKept(point)) kept.push(point);
    if (isKept(point) !== isKept(next)) kept.push(meet(point, next, at));
  });
  return kept;
}

// Where the line between two points crosses the crease.
function meet([ax, ay]: Point, [bx, by]: Point, at: number): Point {
  const share = (at - ax - ay) / (bx + by - ax - ay);
  return [ax + (bx - ax) * share, ay + (by - ay) * share];
}

// An empty polygon would be ignored and show everything, so one point stands for nothing.
function polygon(shape: Point[]) {
  if (shape.length < 3) return 'polygon(0 0)';
  return `polygon(${shape.map(([x, y]) => `${x}px ${y}px`).join(',')})`;
}

export function fold(width: number, height: number, at: number) {
  const sheet: Point[] = [[0, 0], [width, 0], [width, height], [0, height]];
  const turned = cut(sheet, at, 'far').map(([x, y]): Point => [at - y, at - x]);
  return { front: polygon(cut(sheet, at, 'near')), back: polygon(turned) };
}
