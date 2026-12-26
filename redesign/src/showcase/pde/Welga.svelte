<script lang="ts">
  import { onMount } from 'svelte';
  import Runs from '../../diagrams/Runs.svelte';
  import { PARTS, placeAlone } from './page';

  const SPLIT = { name: 'Split' };
  const SCAN = { name: 'Scan' };

  // First every part is found, one after the other, and then each gets a place of its own.
  const EACH = 110;
  const UNTIL_APART = EACH * PARTS.length + 450;

  let step = $state<'crowded' | 'found' | 'apart'>('crowded');
  let isScan = $state(false);
  let timer = 0;

  const pressed = $derived([...(step === 'crowded' ? [] : [SPLIT]), ...(isScan ? [SCAN] : [])]);

  function split() {
    clearTimeout(timer);
    if (step !== 'crowded') {
      step = 'crowded';
      return;
    }
    step = 'found';
    timer = window.setTimeout(() => (step = 'apart'), UNTIL_APART);
  }

  function press(run: { name: string }) {
    if (run === SCAN) isScan = !isScan;
    else split();
  }

  onMount(() => () => clearTimeout(timer));
</script>

<div class={['page', step, { scan: isScan }]}>
  {#each PARTS as { name, size, lines, holes, place }, i (name)}
    {@render part(name, size, lines, holes, step === 'apart' ? placeAlone(i) : place, i)}
  {/each}
  <div class="title"><u></u><u></u><u></u></div>
</div>

<Runs runs={[SPLIT, SCAN]} {pressed} onpress={press} />

{#snippet part(name: string, size: [number, number], lines: string, holes: [number, number][], { left, top, width, height }: ReturnType<typeof placeAlone>, i: number)}
  <div class="part" role="img" aria-label={name} style:left="{left}%" style:top="{top}%" style:width="{width}%" style:height="{height}%" style:--wait="{step === 'found' ? i * EACH : 0}ms">
    <svg viewBox="0 0 {size[0]} {size[1]}">
      <path d={lines} />
      {#each holes as [x, y], hole (hole)}<circle cx={x} cy={y} r="1.6" />{/each}
    </svg>
  </div>
{/snippet}

<style>
  .page {
    position: relative;
    min-height: 0;
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    transition:
      rotate 400ms ease-out,
      border-color 300ms;
  }

  .part {
    position: absolute;
    display: grid;
    padding: 0.25rem;
    border: var(--line) solid transparent;
    border-radius: 0.625rem;
    corner-shape: squircle;
    transition:
      left 600ms ease-in-out,
      top 600ms ease-in-out,
      width 600ms ease-in-out,
      height 600ms ease-in-out,
      border-color 160ms var(--wait);
  }

  svg {
    width: 100%;
    height: 100%;
    min-height: 0;
    fill: none;
    stroke: var(--ink);
    stroke-width: 1.25;
    stroke-linejoin: round;
  }

  svg * {
    vector-effect: non-scaling-stroke;
  }

  .found .part,
  .part:hover {
    border-color: var(--red);
  }

  .apart {
    border-color: transparent;
  }

  .apart .part:not(:hover) {
    border-color: var(--ink);
  }

  /* The corner every sheet has, with its name on it. It is no part, so it goes. */
  .title {
    position: absolute;
    right: 0;
    bottom: 0;
    display: grid;
    align-content: space-evenly;
    width: 28%;
    height: 40%;
    padding: 0 0.625rem;
    border: solid var(--ink);
    border-width: var(--line) 0 0 var(--line);
    transition: opacity 300ms;
  }

  .title u {
    height: var(--line);
    background: var(--quiet);
  }

  .title u:last-child {
    width: 55%;
  }

  .apart .title {
    opacity: 0;
  }

  /* A page that went through a scanner: a little crooked, and only a picture. */
  .scan:not(.apart) {
    rotate: -2deg;
  }

  .scan svg {
    stroke: var(--quiet);
    stroke-dasharray: 2 1.5;
  }

  @media (prefers-reduced-motion: reduce) {
    .page,
    .part {
      transition: none;
    }
  }
</style>
