export interface Part {
  text: string;
  isKey: boolean;
}

// Stars mark the key words of a point: 'Built a *custom harness* that…'. Every second piece between
// the stars is a key.
export function partsOf(point: string): Part[] {
  return point.split('*').map((text, i) => ({ text, isKey: i % 2 === 1 }));
}
