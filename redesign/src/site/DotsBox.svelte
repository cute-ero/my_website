<script lang="ts">
  import type { Snippet } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { sceneOf, type Scene } from '../lib/letters';
  import { playDots } from '../lib/playDots';
  import { pressOf } from '../lib/press';

  // A box whose words shrink to dots when `shown` changes, and open again as the new ones. The
  // footer is not part of that. `ground` is the color it stands on, like 'on-gold', and may change too.
  interface Props {
    shown: unknown;
    ground?: string;
    children: Snippet;
    footer?: Snippet;
  }

  let { shown, ground, children, footer }: Props = $props();

  let box: HTMLElement;
  let page: HTMLElement | undefined;
  let canvas: HTMLCanvasElement;

  // The link or button that was pressed last, and where, so the change can start there.
  let pressed: Element | undefined;
  let press = { x: 0, y: 0 };
  let before: Scene | undefined;
  let stop: (() => Scene) | undefined;
  let isPlaying = $state(false);

  // The link that was pressed waits until its dots have landed. Every other one takes over at once.
  function onclick(event: MouseEvent) {
    // The second click of a double click lands on the new words, where nobody meant to press anything.
    if (isPlaying && event.detail > 1 && box.contains(event.target as Element)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const link = (event.target as Element).closest('a:not([target]), button');
    if (!link) return;
    if (isPlaying && link === pressed) {
      event.preventDefault();
      return;
    }

    pressed = link;
    press = pressOf(event, link);
  }

  function end() {
    stop = undefined;
    isPlaying = false;
  }

  // Just before the words change: keep the old ones, or the dots when they are still on their way.
  $effect.pre(() => {
    void shown;
    if (!page) return;
    before = stop?.() ?? sceneOf(page, box);
    stop = undefined;
  });

  // Just after: turn the old ones into the new ones.
  $effect(() => {
    void shown;
    const old = before;
    before = undefined;
    page?.scrollTo({ top: 0, behavior: 'instant' });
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

<section class={['box', ground]} aria-live="polite" bind:this={box}>
  <div class={['inside scrolls', { isPlaying }]} bind:this={page}>{@render children()}</div>
  {@render footer?.()}
  <canvas bind:this={canvas} class={{ isPlaying }} aria-hidden="true"></canvas>
</section>

<style>
  section {
    position: relative;
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    padding: 1.75rem 2rem 1.375rem;
  }

  /* The words are drawn on the canvas while they change. The real ones are there all along, so they
     can be clicked and read out at once. */
  .inside.isPlaying {
    opacity: 0;
  }

  /* Only there while it plays, or it would make the page longer. */
  canvas {
    display: none;
    position: absolute;
    border-radius: inherit;
    corner-shape: inherit;
    pointer-events: none;
  }

  canvas.isPlaying {
    display: block;
  }
</style>
