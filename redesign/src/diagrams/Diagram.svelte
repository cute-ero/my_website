<script lang="ts">
  import { onMount } from 'svelte';
  import { bowOf, pointOn, wireOf, type Plan, type Run, type Step } from './plans';

  let { plan }: { plan: Plan } = $props();

  const TRAVEL = 850;
  const REST = 750;

  let run = $state.raw<Run>();
  let step = $state.raw<Step>();
  let share = $state(1);
  let frame = 0;

  const wires = $derived(plan.wires.map((wire) => ({ ...wire, bow: bowOf(plan, wire) })));
  const travelling = $derived(share < 1 ? (step?.send ?? []).map((way) => ({ way, at: placeOf(way) })) : []);

  function placeOf(way: string): [number, number] {
    const { wire, isBack } = wireOf(plan, way)!;
    return pointOn(bowOf(plan, wire), isBack ? 1 - share : share);
  }

  function isOff(id: string, isAsleep = false) {
    if (step?.off?.includes(id)) return true;
    return isAsleep && !step?.awake?.includes(id);
  }

  function play(next: Run) {
    cancelAnimationFrame(frame);
    run = next;
    const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const tick = (now: number) => {
      const passed = Math.max(0, now - start);
      const index = Math.min(next.steps.length - 1, Math.floor(passed / (TRAVEL + REST)));
      const inStep = Math.min(1, (passed - index * (TRAVEL + REST)) / TRAVEL);
      step = next.steps[index];
      share = isCalm ? 1 : inStep * inStep * (3 - 2 * inStep);
      const isDone = index === next.steps.length - 1 && inStep === 1;
      if (!isDone) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  onMount(() => {
    play(plan.runs[0]);
    return () => cancelAnimationFrame(frame);
  });
</script>

<div class="diagram">
  <div class="sheet">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each wires as { between, isRare, bow: [from, handle, to] } (between.join())}
        <path class={{ rare: isRare }} d="M{from}Q{handle} {to}" />
      {/each}
    </svg>
    {#each travelling as { way, at } (way)}
      <i style:left="{at[0]}%" style:top="{at[1]}%"></i>
    {/each}
    {#each plan.nodes as { id, name, about, at, isMain, isAsleep } (id)}
      <p
        class={['node', { main: isMain, off: isOff(id, isAsleep) }]}
        style:left="{at[0]}%"
        style:top="{at[1]}%"
      >
        <strong>{name}</strong>
        {#if about}<span>{about}</span>{/if}
      </p>
    {/each}
  </div>

  <p class="says" aria-live="polite">{step?.says}</p>
  <div class="runs">
    {#each plan.runs as one (one.name)}
      <button aria-pressed={one === run} onclick={() => play(one)}>{one.name}</button>
    {/each}
  </div>
</div>

<style>
  .diagram {
    display: grid;
    grid-template-rows: 1fr auto auto;
    gap: 0.75rem;
    height: 100%;
  }

  .runs {
    display: flex;
    gap: 0.375rem;
  }

  button {
    padding: 0.25rem 0.625rem;
    border: var(--line) solid var(--ink);
    border-radius: 0.625rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    font-weight: 600;
    transition:
      color var(--hover),
      background var(--hover),
      border-color var(--hover);
  }

  button[aria-pressed='true'] {
    color: var(--white);
    background: var(--ink);
  }

  button:hover {
    color: var(--white);
    background: var(--red);
    border-color: var(--red);
  }

  .sheet {
    position: relative;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: none;
    stroke: var(--ink);
    stroke-width: var(--line);
  }

  path {
    vector-effect: non-scaling-stroke;
  }

  .rare {
    stroke: var(--quiet);
    stroke-dasharray: 5 5;
  }

  i {
    position: absolute;
    z-index: 1;
    width: 0.8125rem;
    height: 0.8125rem;
    background: var(--red);
    border: 0.125rem solid var(--white);
    border-radius: 50%;
    translate: -50% -50%;
  }

  .node {
    position: absolute;
    z-index: 2;
    display: grid;
    place-content: center;
    justify-items: center;
    min-width: 5.25rem;
    min-height: 2.25rem;
    padding: 0.375rem 0.75rem;
    color: var(--ink);
    background: var(--white);
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    line-height: 1.2;
    white-space: nowrap;
    translate: -50% -50%;
    transition:
      color 300ms,
      background 300ms,
      border-color 300ms;
  }

  .node strong {
    font-weight: 600;
  }

  .node span {
    font-size: 0.75rem;
  }

  .main {
    color: var(--white);
    background: var(--ink);
  }

  .off {
    background: var(--white);
    border-color: var(--quiet);
    color: var(--quiet);
    border-style: dashed;
  }

  .says {
    min-height: 1.4em;
    font-weight: 500;
    font-size: var(--size-small);
  }
</style>
