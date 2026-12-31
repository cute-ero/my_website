<script lang="ts">
  import type { Facts } from './facts.svelte';
  import type { By } from './rounds';

  // Leads to the fact before or after this one.
  let { facts, by }: { facts: Facts; by: By } = $props();

  const BACK = { name: 'Back', path: 'M14.5 5.5L8 12l6.5 6.5' };
  const NEXT = { name: 'Next', path: 'M9.5 5.5L16 12l-6.5 6.5' };
  const { name, path } = $derived(by === 1 ? NEXT : BACK);
</script>

<button onclick={() => facts.go(by)} aria-label={name}>
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
</button>

<style>
  button {
    display: grid;
    place-items: center;
    width: 3rem;
    height: 3rem;
    background: var(--shade);
    border-radius: 0.9375rem;
    corner-shape: squircle;
    touch-action: manipulation;
    user-select: none;
    -webkit-touch-callout: none;
    transition: color var(--hover);
  }

  button:active {
    color: var(--red-text);
  }

  svg {
    width: 1.5rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
