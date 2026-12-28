<script lang="ts">
  import type { ProjectId } from '../../../lib/content';
  import { FIGURES, PIECES, TABLE } from './figures';
  import type { Piece } from './figures';

  let { id }: { id: ProjectId } = $props();

  function place(piece: Piece) {
    const layer = FIGURES[id].findIndex((other) => other.piece === piece);
    const { x, y, wide, tall, corners, turn } = FIGURES[id][layer];
    const across = corners.map((corner) => `${(corner / wide) * 100}%`).join(' ');
    const down = corners.map((corner) => `${(corner / tall) * 100}%`).join(' ');
    return [
      `left: ${(x / TABLE.wide) * 100}%`,
      `top: ${(y / TABLE.tall) * 100}%`,
      `width: ${(wide / TABLE.wide) * 100}%`,
      `height: ${(tall / TABLE.tall) * 100}%`,
      `border-radius: ${across} / ${down}`,
      `rotate: ${turn}deg`,
      `z-index: ${layer}`,
    ].join('; ');
  }
</script>

<!-- The same ten elements stay in the page for good. A new id only gives them new places. -->
<span class="figure">
  {#each PIECES as piece (piece)}
    <span class="piece {piece.slice(0, -1)}" style={place(piece)}></span>
  {/each}
</span>

<style>
  .figure {
    position: relative;
    display: block;
    isolation: isolate;
    width: 100%;
    aspect-ratio: 4 / 3;
  }

  .piece {
    position: absolute;
    corner-shape: round;
    transition-property: left, top, width, height, border-radius, rotate, z-index;
    transition-duration: var(--move);
    transition-timing-function: var(--ease-move);
  }

  .ink {
    background: var(--ink);
  }

  .red {
    background: var(--red);
  }

  .gold {
    background: var(--gold);
  }
</style>
