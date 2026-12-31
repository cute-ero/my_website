<script lang="ts">
  import { placeOf } from '../places';
  import type { PlaceId } from '../places';
  import Words from '../Words.svelte';
  import { FIRST_MONTH, LEVEL_COUNT, MONTH_COUNT, SLABS } from './pile';

  let picked = $state<PlaceId>('pde');
</script>

<!-- One slab per job, as wide as its months. The right edge of the card is today. -->
<div class="pile" style:--month="{100 / MONTH_COUNT}%" style:--floor="{100 / LEVEL_COUNT}%">
  {#each SLABS as { place, months, level } (place.id)}
    <button
      aria-label={place.company}
      aria-pressed={picked === place.id}
      style:--start={place.from - FIRST_MONTH}
      style:--months={months}
      style:--level={level}
      onclick={() => (picked = place.id)}
    ></button>
  {/each}
</div>

<div class="sky"><Words place={placeOf(picked)} /></div>

<style>
  /* One gap wider than the card, so the last slab ends exactly at its edge. */
  .pile {
    --gap: 6px;
    position: absolute;
    inset: calc(var(--gap) * -1) calc(var(--gap) * -1) 0 0;
  }

  button {
    position: absolute;
    bottom: calc(var(--level) * var(--floor));
    left: calc(var(--start) * var(--month));
    width: calc(var(--months) * var(--month) - var(--gap));
    height: calc(var(--floor) - var(--gap));
    overflow: hidden;
    border-radius: var(--corner-sm);
    background: var(--words);
    transition: background-color var(--hover);
  }

  button:hover {
    background: var(--quiet);
  }

  /* The red runs in at the first month and runs out past the last one. */
  button::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--accent);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 560ms var(--ease-move);
  }

  button[aria-pressed='true']::before {
    transform: scaleX(1);
    transform-origin: left;
  }

  /* The ring lies inside the slab, because some slabs end at the edge of the card. */
  button:focus-visible {
    outline: none;
  }

  button:focus-visible::after {
    content: '';
    position: absolute;
    inset: var(--space-2);
    border: var(--ring) solid var(--ground);
    border-radius: calc(var(--corner-sm) / 2);
  }

  .sky {
    position: absolute;
    top: var(--space-12);
    left: var(--space-12);
    width: 50%;
    height: calc(80% - var(--space-12) - var(--space-6));
  }
</style>
