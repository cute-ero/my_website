<script lang="ts">
  import { TABLE } from './pieces';
  import type { Piece, Scene } from './pieces';

  let { scene }: { scene: Scene } = $props();

  const names = $derived(Object.entries(scene.names ?? {}) as [Piece, [string, string?]][]);

  function place(piece: Piece) {
    const { x, y, wide, tall } = scene.lays.find((lay) => lay.piece === piece)!;
    return [
      `left: ${(x / TABLE.wide) * 100}%`,
      `top: ${(y / TABLE.tall) * 100}%`,
      `width: ${(wide / TABLE.wide) * 100}%`,
      `height: ${(tall / TABLE.tall) * 100}%`,
    ].join('; ');
  }
</script>

<!-- The names and lines of a diagram. The boxes under them are the pieces. -->
<svg viewBox="0 0 {TABLE.wide} {TABLE.tall}" aria-hidden="true">
  <defs>
    <marker id="tip" viewBox="0 0 6 6" refX="5.4" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M1 0.8 L5 3 L1 5.2" />
    </marker>
  </defs>
  {#each scene.lines ?? [] as line (line.path)}
    <path
      class={{ dashed: line.dashed }}
      d={line.path}
      marker-end="url(#tip)"
      marker-start={line.bothWays ? 'url(#tip)' : undefined}
    />
  {/each}
</svg>

{#each names as [piece, [name, more]] (piece)}
  <p class={['name', { onGold: piece.startsWith('gold') }]} style={place(piece)}>
    <strong>{name}</strong>
    {#if more}<span>{more}</span>{/if}
  </p>
{/each}

<style>
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  path {
    fill: none;
    stroke: var(--ink);
    stroke-width: 0.34;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  marker path {
    stroke-width: 1;
  }

  .dashed {
    stroke-dasharray: 1 1.1;
  }

  .name {
    position: absolute;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 0.15em;
    padding: 0 0.7em;
    color: var(--white);
    font-size: max(12px, 2cqw);
    line-height: 1.2;
    text-align: center;
    text-wrap: balance;
  }

  .onGold {
    color: var(--ink);
  }

  strong {
    font-weight: 600;
  }

  span {
    font-size: max(11px, 0.84em);
  }
</style>
