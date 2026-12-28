<script lang="ts">
  import { placeOf } from '../places';
  import type { PlaceId } from '../places';
  import Words from '../Words.svelte';
  import { ARCS, HUB, RADIUS, ROUNDING, SCHOOL, turnTo } from './wheel';
  import type { Arc } from './wheel';

  const NEWEST = ARCS.find((arc) => arc.place.id === 'pde') ?? ARCS[0];

  let picked = $state<PlaceId>(NEWEST.place.id);
  let turn = $state(turnTo(0, NEWEST.middle));

  function pick(arc: Arc) {
    picked = arc.place.id;
    turn = turnTo(turn, arc.middle);
  }
</script>

<div class="wheel" style:--turn="{turn}deg" style:--rounding={ROUNDING * 2}>
  <button aria-label={SCHOOL.company} aria-pressed={picked === SCHOOL.id} onclick={() => (picked = SCHOOL.id)}>
    <svg viewBox="{-RADIUS} {-RADIUS} {2 * RADIUS} {2 * RADIUS}">
      <circle r={HUB} />
      <circle class="ring" r={HUB} />
    </svg>
  </button>
  {#each ARCS as arc (arc.place.id)}
    <button aria-label={arc.place.company} aria-pressed={picked === arc.place.id} onclick={() => pick(arc)}>
      <svg viewBox="{-RADIUS} {-RADIUS} {2 * RADIUS} {2 * RADIUS}">
        <path d={arc.path} />
        <path class="ring" d={arc.path} />
      </svg>
    </button>
  {/each}
</div>

<div class="side"><Words place={placeOf(picked)} /></div>

<style>
  .wheel {
    position: absolute;
    top: var(--space-6);
    bottom: var(--space-6);
    left: var(--space-6);
    aspect-ratio: 1;
    transform: rotate(var(--turn));
    transition: transform var(--move) var(--ease-move);
  }

  /* Every button covers the whole wheel, but only its own shape can be pressed. */
  button {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  svg {
    --shape: var(--words);
    width: 100%;
    height: 100%;
    fill: var(--shape);
    stroke: var(--shape);
    stroke-width: var(--rounding);
    stroke-linejoin: round;
  }

  path,
  circle {
    pointer-events: auto;
    transition:
      fill var(--hover),
      stroke var(--hover);
  }

  button:hover svg {
    --shape: var(--quiet);
  }

  button[aria-pressed='true'] svg {
    --shape: var(--accent);
  }

  /* The focus ring follows the shape, not the square around the wheel. */
  .ring {
    fill: none;
    stroke: none;
    stroke-width: 3;
    pointer-events: none;
  }

  button:focus-visible {
    outline: none;
  }

  button:focus-visible .ring {
    stroke: var(--ground);
  }

  .side {
    --height: 360px;
    position: absolute;
    top: calc(50% - var(--height) / 2);
    right: var(--space-12);
    width: 44%;
    height: var(--height);
  }
</style>
