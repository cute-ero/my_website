<script lang="ts">
  import { onMount } from 'svelte';
  import Board from './Board.svelte';
  import { type Node, type Path, type Plan, type Point, type Run, type Step } from './plans';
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
  let sheet = $state<HTMLElement>()!;
  let trips: Trip[] = [];
  let frame = 0;

  const RUN = 'run';
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)');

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
    const [across, down] = [sheet.clientWidth / rem, sheet.clientHeight / rem];
    const size = plan.turned ? { width: down, height: across } : { width: across, height: down };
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
    pointed = undefined;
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
  <Board {plan} off={dark} {lit} {dots} {pointed} onpoint={(node) => (pointed = node)} bind:sheet />

  <Runs runs={plan.runs} pressed={run && [run]} says={pointed?.tells ?? says} onpress={press} />
</div>

<style>
  .diagram {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    gap: 1rem;
    min-height: 0;
  }
</style>
