<script lang="ts">
  import { onMount } from 'svelte';
  import { lineOf, meets, pointOn, type Node, type Path, type Plan, type Run, type Step, type Wire } from './plans';
  import { LIVE, placeIn, TIME_TO_READ, TOLD, type Pace } from './travel';

  // `run` is the button that is pressed. One that turns something off stays pressed until it is
  // pressed again, and any other lets go by itself when it is over.
  let { plan, run = $bindable() }: { plan: Plan; run?: Run } = $props();

  interface Trip {
    key: string;
    steps: Step[];
    pace: Pace;
    started: number;
  }

  let step = $state.raw<Step>();
  let says = $state('');
  let saysUntil = 0;
  let pointed = $state.raw<Node>();
  let dots = $state.raw<{ key: string; at: [number, number] }[]>([]);
  let trips: Trip[] = [];
  let frame = 0;

  const RUN = 'run';
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)');
  const lines = $derived(plan.wires.map((wire) => ({ wire, line: lineOf(plan, wire) })));
  const nodes = $derived(plan.nodes.filter((node) => !node.isElsewhere));

  function placeOf(way: string, share: number): [number, number] {
    return pointOn(lineOf(plan, way.split('>') as Wire), share);
  }

  function isOff({ id, isAsleep }: Node) {
    if (run?.off?.includes(id)) return true;
    return !!isAsleep && !step?.awake?.includes(id);
  }

  // What is off, and so every wire to it.
  const dark = $derived(new Set(plan.nodes.filter(isOff).map((node) => node.id)));

  // Moves everything that is on its way.
  function draw(now: number) {
    const next: typeof dots = [];
    for (const trip of trips) {
      const place = placeIn(trip.steps, trip.pace, Math.max(0, now - trip.started));
      if (trip.key === RUN) step = place.step;
      if (place.isDone) {
        trips = trips.filter((other) => other !== trip);
        if (trip.key === RUN && !run?.off) run = undefined;
      } else if (!isCalm.matches && place.share < 1) {
        for (const way of place.step.send) next.push({ key: trip.key + way, at: placeOf(way, place.share) });
      }
    }
    dots = next;
    frame = trips.length > 0 ? requestAnimationFrame(draw) : 0;
  }

  function start(key: string, steps: Step[], pace: Pace) {
    trips = [...trips.filter((trip) => trip.key !== key), { key, steps, pace, started: performance.now() }];
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function say(words: string) {
    says = words;
    saysUntil = performance.now() + TIME_TO_READ;
  }

  function hush() {
    says = '';
    saysUntil = 0;
  }

  function press(next: Run) {
    const isRunning = trips.some((trip) => trip.key === RUN);
    if (next === run && isRunning && !next.off) return;
    step = undefined;
    if (next === run) {
      trips = trips.filter((trip) => trip.key !== RUN);
      run = undefined;
      hush();
      return;
    }
    run = next;
    say(next.says);
    start(RUN, next.steps, TOLD);
  }

  // Something that really happens, beside the run. One of each kind is on its way at a time, and
  // a run that is being told is not talked over. Its words wait for nobody: when the line there now
  // is too new to have been read, only the dots move.
  export function send(kind: string, path: Path) {
    if (trips.some((trip) => trip.key === kind || trip.key === RUN)) return;
    start(kind, path.steps, LIVE);
    if (path.says && performance.now() >= saysUntil) say(path.says);
  }

  onMount(() => () => cancelAnimationFrame(frame));
</script>

<div class="diagram">
  <div class="sheet">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each lines as { wire, line } (wire.join())}
        <line
          class={{ off: wire.some((id) => dark.has(id)), pointed: pointed && meets(line, pointed) }}
          x1={line[0][0]}
          y1={line[0][1]}
          x2={line[1][0]}
          y2={line[1][1]}
        />
      {/each}
    </svg>
    {#each dots as { key, at } (key)}
      <i style:left="{at[0]}%" style:top="{at[1]}%"></i>
    {/each}
    {#each nodes as node (node.id)}
      <p
        class={['node', { main: node.isMain, off: dark.has(node.id) }]}
        style:left="{node.x}%"
        style:top="{node.rows[0]}%"
        style:height="calc({node.rows.at(-1)! - node.rows[0]}% + var(--tall))"
        onpointerenter={() => (pointed = node)}
        onpointerleave={() => (pointed = undefined)}
      >
        <strong>{node.name}</strong>
        {#if node.about}<span>{node.about}</span>{/if}
      </p>
    {/each}
  </div>

  <footer>
    <div class="runs">
      {#each plan.runs as one (one.name)}
        <button aria-pressed={one === run} onclick={() => press(one)}>{one.name}</button>
      {/each}
    </div>
    <p class="says" aria-live="polite">{pointed?.tells ?? says}</p>
  </footer>
</div>

<style>
  .diagram {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 1rem;
    min-height: 0;
  }

  footer {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding-left: 1.5rem;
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
    color: var(--page);
    background: var(--ink);
  }

  button:hover {
    color: var(--on-red);
    background: var(--red);
    border-color: var(--red);
  }

  .sheet {
    --tall: 2.75rem;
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

  line {
    vector-effect: non-scaling-stroke;
  }

  line.off {
    stroke: var(--quiet);
    stroke-dasharray: 5 5;
  }

  line.pointed {
    stroke: var(--red);
  }

  i {
    position: absolute;
    z-index: 1;
    width: 0.8125rem;
    height: 0.8125rem;
    background: var(--red);
    border: 0.125rem solid var(--page);
    border-radius: 50%;
    translate: -50% -50%;
  }

  .node {
    position: absolute;
    z-index: 2;
    display: grid;
    place-content: center;
    justify-items: center;
    width: 8.75rem;
    margin-top: calc(var(--tall) / -2);
    color: var(--ink);
    background: var(--page);
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    font-size: var(--size-small);
    line-height: 1.2;
    white-space: nowrap;
    translate: -50%;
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
    color: var(--page);
    background: var(--ink);
  }

  .off {
    background: var(--page);
    border-color: var(--quiet);
    color: var(--quiet);
    border-style: dashed;
  }

  .node:hover {
    border-color: var(--red);
  }

  .says {
    font-weight: 500;
    font-size: var(--size-small);
  }
</style>
