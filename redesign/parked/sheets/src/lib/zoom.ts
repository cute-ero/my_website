// The pages are drawn for windows from 1280x720 up to 1600x900. A smaller or a bigger window
// shows the same page, only smaller or larger, so nothing ever has to wrap or overlap.
const SMALLEST = { width: 1280, height: 720 };
const LARGEST = { width: 1600, height: 900 };

export function zoomFor(width: number, height: number): number {
  const down = Math.min(width / SMALLEST.width, height / SMALLEST.height);
  if (down < 1) return down;
  const up = Math.min(width / LARGEST.width, height / LARGEST.height);
  return Math.max(up, 1);
}
