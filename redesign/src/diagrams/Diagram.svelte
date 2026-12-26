<script lang="ts">
  import { onMount } from 'svelte';
  import { BOX, lineOf, meets, type Node, type Path, type Plan, type Point, type Run, type Step } from './plans';
  import Runs from './Runs.svelte';
  import { LIVE, placeIn, timesOf, TIME_TO_READ, TOLD, type Pace } from './travel';

  // `run` is the button that is pressed. One that turns something off stays pressed until it is
  // pressed again, and any other lets go by itself when it is over. `onshow` hears what a step
  // wants shown beside the sheet, and `isBesideLit` is whether something just reached what stands there.
  interface Props {
    plan: Plan;
    run?: Run;
    isBesideLit?: boolean;
    onshow?: (what: string) => void;
  }

  let { plan, run = $bindable(), isBesideLit = $bindable(false), onshow }: Props = $props();

  interface Trip {
    key: string;
    timed: ReturnType<typeof timesOf>;
    started: number;
  }

  let step = $state.raw<Step>();
  let says = $state('');
  let saysUntil = 0;
  let pointed = $state.raw<Node>();
  let dots = $state.raw<{ key: string; at: Point }[]>([]);
  let lit = $state.raw<string[]>([]);
  let sheet: HTMLElement;
  let trips: Trip[] = [];
  let frame = 0;

  const RUN = 'run';
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)');
  const lines = $derived(plan.wires.map((wire) => ({ wire, line: lineOf(plan, wire) })));
  const nodes = $derived(plan.nodes.filter((node) => !node.isElsewhere));

  function isOff({ id, isAsleep }: Node) {
    if (run?.off?.includes(id)) return true;
    return !!isAsleep && !step?.awake?.includes(id);
  }

  // What is off, and so every wire to it.
  const dark = $derived(new Set(plan.nodes.filter(isOff).map((node) => node.id)));

  // Moves everything that is on its way.
  function draw(now: number) {
    const next: typeof dots = [];
    const reached: string[] = [];
    for (const trip of trips) {
      const place = placeIn(trip.timed, Math.max(0, now - trip.started));
      reached.push(...place.lit);
      if (!isCalm.matches) next.push(...place.dots.map((at, i) => ({ key: trip.key + i, at })));
      if (trip.key === RUN && place.step !== step) {
        step = place.step;
        if (step.shows) onshow?.(step.shows);
      }
      if (place.isDone) {
        trips = trips.filter((other) => other !== trip);
        if (trip.key === RUN && !run?.off) run = undefined;
      }
    }
    dots = next;
    lit = reached;
    isBesideLit = plan.nodes.some((node) => node.isElsewhere && reached.includes(node.id));
    frame = trips.length > 0 ? requestAnimationFrame(draw) : 0;
  }

  function start(key: string, steps: Step[], pace: Pace) {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const size = { width: sheet.clientWidth / rem, height: sheet.clientHeight / rem };
    const timed = timesOf(plan, steps, pace, size);
    trips = [...trips.filter((trip) => trip.key !== key), { key, timed, started: performance.now() }];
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
  <div class="sheet" bind:this={sheet} style:--wide="{BOX.width}rem" style:--tall="{BOX.height}rem">
    {#each plan.areas ?? [] as { name, rows, nameAt } (name)}
      <div class="area" style:top="{rows[0]}%" style:height="{rows[1] - rows[0]}%"></div>
      <p class="name" style:left="{nameAt}%" style:top="{rows[0]}%">{name}</p>
    {/each}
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
        class={['node', { main: node.isMain, off: dark.has(node.id), lit: lit.includes(node.id) }]}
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

  <Runs runs={plan.runs} pressed={run && [run]} says={pointed?.tells ?? says} onpress={press} />
</div>

<style>
  .diagram {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 1rem;
    min-height: 0;
  }

  .sheet {
    position: relative;
  }

  .area {
    position: absolute;
    inset-inline: 1.5rem -0.75rem;
    margin-block: calc(var(--tall) * -0.8);
    padding-block: calc(var(--tall) * 0.8);
    box-sizing: content-box;
    background: var(--shade);
    border-radius: 1.25rem;
    corner-shape: squircle;
  }

  .name {
    position: absolute;
    font-weight: 600;
    translate: -50% -50%;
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
    width: var(--wide);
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
      border-color 160ms,
      box-shadow 160ms;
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

  /* Something just got here. */
  .lit {
    border-color: var(--red);
    border-style: solid;
    box-shadow: var(--lit);
  }
</style>
