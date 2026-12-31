// Where a tab rips off the poster. Each point is [percent across, pixels down].
// The stub reaches one pixel further than the tab starts, so no gold line shows while it hangs.
const TEARS = [
  [[0, 6], [22, 11], [48, 4], [70, 9], [100, 5]],
  [[0, 4], [31, 9], [58, 12], [83, 5], [100, 8]],
  [[0, 10], [17, 5], [44, 10], [76, 6], [100, 11]],
];

export function tearOf(index: number) {
  const points = TEARS[index % TEARS.length];
  const top = points.map(([x, y]) => `${x}% ${y}px`);
  const bottom = points.map(([x, y]) => `${x}% ${y + 2}px`).reverse();
  return {
    tab: `polygon(${top.join(',')}, 100% 100%, 0 100%)`,
    stub: `polygon(0 0, 100% 0, ${bottom.join(',')})`,
  };
}
