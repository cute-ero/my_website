// The sun that turns into a moon, as in Breader (frontend/src/components/ThemeToggle.tsx).

type Point = number[];

const rad = (angle: number) => (angle * Math.PI) / 180;

/** A circle's arc from one angle to another as cubic curves: each curve's two handles and its end. */
function arc(cx: number, cy: number, r: number, from: number, to: number, parts: number): Point[] {
  const points: Point[] = [];
  const step = (to - from) / parts;
  const k = (4 / 3) * Math.tan(rad(step) / 4);
  for (let i = 0; i < parts; i += 1) {
    const a = rad(from + step * i);
    const b = rad(from + step * (i + 1));
    points.push(
      [cx + r * (Math.cos(a) - k * Math.sin(a)), cy + r * (Math.sin(a) + k * Math.cos(a))],
      [cx + r * (Math.cos(b) + k * Math.sin(b)), cy + r * (Math.sin(b) - k * Math.cos(b))],
      [cx + r * Math.cos(b), cy + r * Math.sin(b)],
    );
  }
  return points;
}

// The sun's ring and the moon's crescent are the same five curves: three round the outside, two back
// across. In the sun both go round one small circle. In the moon the two come back along a second
// circle that bites the first. The tips are where those two circles meet.
const TIP = 262.5;
const END = 7.5;
const SUN: Point[] = [
  [12 + 4.25 * Math.cos(rad(TIP)), 12 + 4.25 * Math.sin(rad(TIP))],
  ...arc(12, 12, 4.25, TIP, END, 3),
  ...arc(12, 12, 4.25, END + 360, TIP, 2),
];
const MOON: Point[] = [
  [12 + 8.5 * Math.cos(rad(TIP)), 12 + 8.5 * Math.sin(rad(TIP))],
  ...arc(12, 12, 8.5, TIP, END, 3),
  ...arc(17, 7, 7, 60.7, 209.3, 2),
];

/** The outline part way from sun (0) to moon (1), for the `d` of a path. */
export function shape(share: number): string {
  const points = SUN.map((sun, i) => sun.map((from, axis) => Math.round((from + (MOON[i][axis] - from) * share) * 100) / 100));
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 3) {
    d += `C${points[i]} ${points[i + 1]} ${points[i + 2]}`;
  }
  return `${d}Z`;
}

/** Slow, fast, slow. */
export function ease(x: number): number {
  if (x < 0.5) return 4 * x * x * x;
  return 1 - Math.pow(-2 * x + 2, 3) / 2;
}
