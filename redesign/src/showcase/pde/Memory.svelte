<script lang="ts">
  import { onMount } from 'svelte';
  import { flip } from 'svelte/animate';
  import { crossfade, fade } from 'svelte/transition';
  import Runs from '../../diagrams/Runs.svelte';
  import { BUDGET, isBig, Scheduler, type Job } from './scheduler';

  const LARGE = { name: 'Large job' };
  const SMALL = { name: 'Small job' };
  const TWELVE = { name: '12 drawings' };

  // What the real jobs need, in MB, and how long they take here.
  const BIG_JOB = 1050;
  const SMALL_JOBS = [300, 450, 200];
  const SECONDS = 1.3;

  // More than this many in line would not fit on the page.
  const MOST_WAITING = 40;
  const LONGEST = 0.05;

  // A job is lit when it has just started.
  const LIGHT = 0.5;

  const scheduler = new Scheduler();
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [send, receive] = crossfade({ duration: isCalm ? 0 : 420 });

  let waiting = $state.raw<Job[]>([]);
  let running = $state.raw<Job[]>([]);
  let smallOnes = 0;
  let frame = 0;
  let last = 0;

  const used = $derived(running.reduce((sum, job) => sum + job.memory, 0));

  // The big job stands at the bottom, and the others on top of each other.
  const stack = $derived([...running.filter(isBig), ...running.filter((job) => !isBig(job))]);
  const blocks = $derived(
    stack.map((job, i) => {
      const under = stack.slice(0, i).reduce((sum, other) => sum + other.memory, 0);
      return { ...job, bottom: (under / BUDGET) * 100, height: (job.memory / BUDGET) * 100 };
    }),
  );

  function draw(now: number) {
    scheduler.step(Math.min(LONGEST, (now - last) / 1000));
    last = now;
    waiting = scheduler.waiting;
    running = scheduler.running.map((job) => ({ ...job }));
    frame = scheduler.isIdle ? 0 : requestAnimationFrame(draw);
  }

  const addLarge = () => scheduler.add(BIG_JOB, SECONDS);

  function addSmall() {
    scheduler.add(SMALL_JOBS[smallOnes % SMALL_JOBS.length], SECONDS);
    smallOnes += 1;
  }

  function press(run: { name: string }) {
    const count = run === TWELVE ? 12 : 1;
    for (let i = 0; i < count; i++) {
      if (scheduler.waiting.length >= MOST_WAITING) break;
      if (run !== SMALL) addLarge();
      if (run !== LARGE) addSmall();
    }
    waiting = [...scheduler.waiting];
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  onMount(() => () => cancelAnimationFrame(frame));
</script>

<div class="scheduler">
  <h3>Waiting <span>{waiting.length}</span></h3>
  <h3>Memory <span>{(used / 1000).toFixed(2)} of 1.5 GB</span></h3>

  <div class="line">
    {#each waiting as job (job.id)}
      <b class={{ big: isBig(job) }} out:send={{ key: job.id }} animate:flip={{ duration: isCalm ? 0 : 250 }}></b>
    {/each}
  </div>

  <div class="memory">
    {#each blocks as { id, gone, seconds, bottom, height } (id)}
      <div class={['job', { lit: gone < LIGHT }]} style:bottom="{bottom}%" style:height="{height}%" in:receive={{ key: id }} out:fade={{ duration: isCalm ? 0 : 200 }}>
        <i style:width="{Math.min(1, gone / seconds) * 100}%"></i>
      </div>
    {/each}
  </div>
</div>

<Runs runs={[LARGE, SMALL, TWELVE]} onpress={press} />

<style>
  .scheduler {
    display: grid;
    grid-template-columns: 1fr 1.35fr;
    grid-template-rows: auto minmax(0, 1fr);
    gap: 0.625rem 1.5rem;
    min-height: 0;
  }

  h3 {
    font-size: var(--size-small);
    font-weight: 600;
    white-space: nowrap;
  }

  h3 span {
    color: var(--quiet);
    font-weight: 500;
  }

  .line {
    display: flex;
    flex-wrap: wrap;
    align-content: start;
    align-items: end;
    gap: 0.25rem;
  }

  .line b {
    width: 1.125rem;
    height: 0.5rem;
    background: var(--ink);
    border-radius: 0.1875rem;
  }

  .line .big {
    height: 1.375rem;
  }

  .memory {
    position: relative;
    background: var(--shade);
    border: var(--line) solid var(--ink);
    border-radius: 0.75rem;
    corner-shape: squircle;
    overflow: hidden;
  }

  .job {
    position: absolute;
    inset-inline: 0;
    overflow: hidden;
    background: var(--faint);
    border: 0.125rem solid var(--shade);
    border-radius: 0.625rem;
    corner-shape: squircle;
    transition:
      bottom 300ms ease-out,
      border-color 160ms;
  }

  .job i {
    position: absolute;
    inset: 0 auto 0 0;
    background: var(--ink);
  }

  .lit {
    border-color: var(--red);
  }

  @media (prefers-reduced-motion: reduce) {
    .job {
      transition: none;
    }
  }
</style>
