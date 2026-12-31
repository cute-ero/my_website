<script lang="ts">
  import { onMount } from 'svelte';
  import { flip } from 'svelte/animate';
  import { crossfade, fade } from 'svelte/transition';
  import { Jobs } from '../showcase/pde/jobs.svelte';
  import { isBig } from '../showcase/pde/scheduler';
  import Hint, { learn } from './Hint.svelte';
  import Screen from './Screen.svelte';
  import { SCHEDULER } from './words';

  let { isHere }: { isHere: boolean } = $props();

  // Every tap is one drawing. The screen is the memory: a drawing takes as much of it as it needs, and
  // what does not fit waits at the top. Every third one is large.
  const LARGE_EVERY = 3;

  const jobs = new Jobs();
  const isCalm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [send, receive] = crossfade({ duration: isCalm ? 0 : 420 });
  let taps = 0;

  function press() {
    learn('Tap');
    taps += 1;
    if (taps % LARGE_EVERY === 0) jobs.addLarge();
    else jobs.addSmall();
  }

  onMount(() => () => jobs.stop());
</script>

<Screen {isHere} name="PDF Scheduler" text={SCHEDULER}>
  <button onclick={press} aria-label="Add a drawing">
    <span class="row"><span>Memory</span><strong>{(jobs.used / 1000).toFixed(2)} of 1.5 GB</strong></span>
    <span class="line">
      {#each jobs.waiting as job (job.id)}
        <b class={{ big: isBig(job) }} out:send={{ key: job.id }} animate:flip={{ duration: isCalm ? 0 : 250 }}></b>
      {/each}
    </span>
    <span class="memory">
      {#each jobs.blocks as { id, isLarge, gone, seconds, bottom, height } (id)}
        <span class={['job', { big: isLarge }]} style:bottom="{bottom}%" style:height="{height}%" in:receive={{ key: id }} out:fade={{ duration: isCalm ? 0 : 200 }}>
          <i style:width="{Math.min(1, gone / seconds) * 100}%"></i>
        </span>
      {/each}
    </span>
  </button>
  <div class="hint"><Hint what="Tap" /></div>
</Screen>

<style>
  button {
    display: grid;
    grid-template-rows: auto 1.125rem minmax(0, 1fr);
    gap: 0.5rem;
    width: 100%;
    height: 100%;
    padding: 0;
    touch-action: manipulation;
  }

  .row {
    display: flex;
    justify-content: space-between;
    padding-inline: var(--side);
  }

  strong {
    font-weight: 700;
  }

  .line {
    display: flex;
    align-items: end;
    gap: 0.1875rem;
    padding-inline: var(--side);
    overflow: hidden;
  }

  .line b {
    flex: none;
    width: 1rem;
    height: 0.4375rem;
    background: var(--ink);
    border-radius: 0.1875rem;
  }

  .line .big {
    height: 1.125rem;
    background: var(--gold);
  }

  .memory {
    position: relative;
    display: block;
    background: var(--shade);
    border-radius: var(--corner-lg) var(--corner-lg) 0 0;
    corner-shape: squircle;
  }

  .job {
    --ground: var(--ground-ink);
    position: absolute;
    inset-inline: 0;
    overflow: hidden;
    background: color-mix(in srgb, var(--ground) 34%, var(--page));
    border: solid var(--page);
    border-width: 0.125rem 0;
    border-radius: var(--corner-lg);
    corner-shape: squircle;
    transition: bottom 300ms ease-out;
  }

  .job.big {
    --ground: var(--gold);
  }

  .job i {
    position: absolute;
    inset: 0 auto 0 0;
    background: var(--ground);
  }

  .hint {
    position: absolute;
    bottom: 38%;
    left: 50%;
    translate: -50%;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .job {
      transition: none;
    }
  }
</style>
