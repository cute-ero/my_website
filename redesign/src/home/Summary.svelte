<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { fade } from 'svelte/transition';
  import { ABOUT_ME, QUICK_LINKS, type Item } from '../lib/glance';
  import { partsOf } from '../lib/keyWords';
  import { sceneOf, type Scene } from '../lib/letters';
  import { playDots } from '../lib/playDots';
  import Go from '../site/Go.svelte';
  import Links from './Links.svelte';
  import Rows from './Rows.svelte';

  // The job or project that was clicked, or nothing: then it is about me.
  let { item }: { item?: Item } = $props();

  let box: HTMLElement;
  let page: HTMLElement | undefined;
  let canvas: HTMLCanvasElement;

  // The link that was pressed last, and where, so the change can start there.
  let pressed: Element | undefined;
  let press = { x: 0, y: 0 };
  let before: Scene | undefined;
  let stop: (() => Scene) | undefined;
  let isPlaying = $state(false);

  // GitHub and Live come and go while the words are dots.
  const buttons = $derived(prefersReducedMotion.current ? { duration: 0 } : { delay: 300, duration: 130 });

  // The link that was pressed waits until its dots have landed. Every other one takes over at once.
  function onclick(event: MouseEvent) {
    const link = (event.target as Element).closest('a[href^="#"]');
    if (!link) return;
    if (isPlaying && link === pressed) {
      event.preventDefault();
      return;
    }

    pressed = link;
    const isKey = event.detail === 0;
    const { left, top, width, height } = link.getBoundingClientRect();
    press = isKey ? { x: left + width / 2, y: top + height / 2 } : { x: event.clientX, y: event.clientY };
  }

  function end() {
    stop = undefined;
    isPlaying = false;
  }

  // Just before the words change: keep the old ones, or the dots when they are still on their way.
  $effect.pre(() => {
    void item;
    if (!page) return;
    before = stop?.() ?? sceneOf(page, box);
    stop = undefined;
  });

  // Just after: turn the old ones into the new ones.
  $effect(() => {
    void item;
    const old = before;
    before = undefined;
    if (!old || !page || prefersReducedMotion.current) return;

    const { left, top } = box.getBoundingClientRect();
    const start = { x: press.x - left, y: press.y - top };
    isPlaying = true;
    stop = playDots(canvas, old, sceneOf(page, box), start, end);
    return () => {
      stop?.();
      end();
    };
  });
</script>

<svelte:window onclickcapture={onclick} />

<section class="box" aria-live="polite" bind:this={box}>
  <div class={['inside', { isPlaying }]} bind:this={page}>
    <header>
      <div class="heading">
        <h1 style:view-transition-name={item?.id === 'breader' ? 'title' : undefined}>{item?.name ?? 'About Me'}</h1>
      </div>
      {#if item?.period}<p>{item.period}</p>{/if}
    </header>

    <ul class="points">
      {#each item?.points ?? ABOUT_ME as point (point)}
        <li>
          {#each partsOf(point) as { text, isKey }}{#if isKey}<strong>{text}</strong>{:else}{text}{/if}{/each}
        </li>
      {/each}
    </ul>

    {#if !item}
      <div class="heading quick"><h2>Quick Links</h2></div>
      <Rows rows={QUICK_LINKS} />
    {/if}
  </div>

  <footer>
    {#if item?.github}<span transition:fade={buttons}><Go href={item.github} name="GitHub" /></span>{/if}
    {#if item?.live}<span transition:fade={buttons}><Go href={item.live} name="Live" /></span>{/if}
    <Links />
  </footer>

  <canvas bind:this={canvas} class={{ isPlaying }} aria-hidden="true"></canvas>
</section>

<style>
  section {
    --row-gap: 2rem;
    position: relative;
    display: grid;
    grid-template-rows: 1fr auto;
    padding: 1.75rem 2rem 1.375rem;
  }

  /* The words are drawn on the canvas while they change. The real ones are there all along, so they
     can be clicked and read out at once. */
  .inside.isPlaying {
    opacity: 0;
  }

  canvas {
    position: absolute;
    pointer-events: none;
    visibility: hidden;
  }

  canvas.isPlaying {
    visibility: visible;
  }

  header {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  h1,
  h2 {
    color: var(--ink);
    font-size: var(--size-lead);
  }

  header p {
    margin-top: 0.25rem;
  }

  /* More room between two sections than inside one. */
  .quick {
    margin-block: 3rem 1.75rem;
  }

  .points {
    display: grid;
    gap: 0.875rem;
    margin-top: 1.75rem;
    color: var(--quiet);
    line-height: 1.45;
    text-wrap: balance;
  }

  strong {
    color: var(--ink);
    font-weight: 600;
  }

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 2.75rem;
  }
</style>
