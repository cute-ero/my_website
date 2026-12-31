<script lang="ts" module>
  // Whoever has done it once knows that it can be done, also when the screen comes by again.
  const known = $state<string[]>([]);

  export function learn(what: string) {
    if (!known.includes(what)) known.push(what);
  }
</script>

<script lang="ts">
  import { fade } from 'svelte/transition';

  // What a finger can do here, drawn as the arrow in Breader is (../showcase/Try.svelte).
  let { what, isSideways = false }: { what: string; isSideways?: boolean } = $props();

  const THERE = 'M62 34C40 38 18 30 4 8M3 21L3.5 7L16 12';
  const SIDEWAYS = 'M3 26C22 16 42 16 61 24M50 14L61.5 24L48 31';
</script>

{#if !known.includes(what)}
  <p aria-hidden="true" out:fade={{ duration: 160 }}><svg viewBox="0 0 64 40"><path d={isSideways ? SIDEWAYS : THERE} /></svg>{what}</p>
{/if}

<style>
  p {
    display: flex;
    gap: 0.625rem;
    align-items: end;
    width: max-content;
    font-size: var(--size-lead);
    font-weight: 600;
    line-height: 1;
    pointer-events: none;
  }

  svg {
    width: 4rem;
    fill: none;
    stroke: var(--red);
    stroke-width: 2.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
