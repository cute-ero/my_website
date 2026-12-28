<script lang="ts">
  // Placed by hand, close together at the top and thinning out as they fall.
  const PETALS = [
    { x: 452, y: 96, size: 1, turn: 24 },
    { x: 372, y: 176, size: 0.62, turn: -38 },
    { x: 498, y: 236, size: 0.5, turn: 78 },
    { x: 296, y: 312, size: 0.8, turn: 48 },
    { x: 402, y: 418, size: 0.42, turn: -12 },
    { x: 168, y: 520, size: 0.56, turn: 104 },
  ];
</script>

<svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true">
  {#each PETALS as petal (petal.x)}
    <path
      transform="translate({petal.x} {petal.y}) rotate({petal.turn}) scale({petal.size})"
      d="M0-46C30-34 40-4 22 26 14 40 4 46-4 46-28 34-38 4-24-24-18-36-8-44 0-46z"
      fill="var(--red-deep)"
    />
  {/each}
</svg>
