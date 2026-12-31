<script lang="ts">
  import { onMount } from 'svelte';
  import { flip } from 'svelte/animate';
  import { crossfade, fade } from 'svelte/transition';
  import Runs from '../../diagrams/Runs.svelte';
  import { Jobs } from './jobs.svelte';
  import { isBig } from './scheduler';

  const LARGE = { name: 'Large job' };
  const SMALL = { name: 'Small job' };
  const TWELVE = { name: '12 drawings' };

  // A job is lit when it has just started.
  const LIGHT = 0.5;

  const jobs = new Jobs();
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [send, receive] = crossfade({ duration: isCalm ? 0 : 420 });

  function press(run: { name: string }) {
    const count = run === TWELVE ? 12 : 1;
    for (let i = 0; i < count; i++) {
      if (run !== SMALL) jobs.addLarge();
      if (run !== LARGE) jobs.addSmall();
    }
  }

  onMount(() => () => jobs.stop());
</script>

<div class="scheduler">
  <h3 class="waiting">Waiting <span>{jobs.waiting.length}</span></h3>
  <h3>Memory <span>{(jobs.used / 1000).toFixed(2)} of 1.5 GB</span></h3>

  <div class="line">
    {#each jobs.waiting as job (job.id)}
      <b class={{ big: isBig(job) }} out:send={{ key: job.id }} animate:flip={{ duration: isCalm ? 0 : 250 }}></b>
    {/each}
  </div>

  <div class="memory">
    {#each jobs.blocks as { id, gone, seconds, bottom, height } (id)}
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
