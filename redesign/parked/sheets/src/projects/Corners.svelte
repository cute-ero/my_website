<script lang="ts">
  import { TABLE } from './pieces';
  import type { Scene } from './pieces';

  let { scene }: { scene: Scene } = $props();

  const panels = $derived((scene.corners ?? []).map((piece) => scene.lays.find((lay) => lay.piece === piece)!));
</script>

<!-- What the panel model sees: an outline and four corners for every panel. -->
<svg viewBox="0 0 {TABLE.wide} {TABLE.tall}" aria-hidden="true">
  {#each panels as { piece, x, y, wide, tall } (piece)}
    <rect {x} {y} width={wide} height={tall} />
    <circle cx={x} cy={y} r="1.3" />
    <circle cx={x + wide} cy={y} r="1.3" />
    <circle cx={x + wide} cy={y + tall} r="1.3" />
    <circle cx={x} cy={y + tall} r="1.3" />
  {/each}
</svg>

<style>
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  rect {
    fill: none;
    stroke: var(--white);
    stroke-width: 0.5;
  }

  circle {
    fill: var(--white);
    stroke: var(--ink);
    stroke-width: 0.5;
  }
</style>
