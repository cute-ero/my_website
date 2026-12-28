<script lang="ts">
  import { onMount } from 'svelte';
  import type { Ask, ServerName } from '../diagrams/asks';
  import { followPushes } from '../lib/pushes';
  import { getStep } from './glide';

  // Breader itself, its own code, with a pretend server of its own (demo/). It is drawn at the
  // width of a real screen and made smaller to fit, so it lays itself out as it does there.
  let {
    screenWidth,
    off = [],
    onask,
  }: { screenWidth: number; off?: ServerName[]; onask?: (ask: Ask) => void } = $props();

  const step = getStep();

  let frame: HTMLIFrameElement;
  let width = $state(0);
  let height = $state(0);
  let isLoaded = $state(false);
  // Nothing on this site moves before it is touched, so what the app asks as it opens is not told.
  let isTouched = false;

  const scale = $derived(width / screenWidth);

  // What the app can be told: demo/server/report.ts.
  function tell(order: object) {
    frame.contentWindow?.postMessage(order, location.origin);
  }

  function tellOff() {
    tell({ type: 'breader:off', servers: $state.snapshot(off) });
  }

  function hear(event: MessageEvent) {
    if (event.source !== frame.contentWindow) return;
    if (event.data?.type !== 'breader:ask') return;
    if (isTouched) onask?.(event.data);
  }

  function ready() {
    isLoaded = true;
    const touch = () => (isTouched = true);
    frame.contentWindow!.addEventListener('pointerdown', touch, true);
    frame.contentWindow!.addEventListener('keydown', touch, true);
    followPushes(frame.contentWindow!, step);
    tellOff();
  }

  $effect(() => {
    if (off && isLoaded) tellOff();
  });

  onMount(() => {
    addEventListener('message', hear);
    // Scrolled away, it stops reading aloud.
    const watch = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) tell({ type: 'breader:hush' });
    });
    watch.observe(frame);
    return () => {
      removeEventListener('message', hear);
      watch.disconnect();
    };
  });
</script>

<div class="screen" bind:clientWidth={width} bind:clientHeight={height}>
  <iframe
    bind:this={frame}
    src="/breader/index.html"
    title="Breader"
    allow="autoplay; fullscreen"
    class={{ loaded: isLoaded }}
    style:width="{screenWidth}px"
    style:height="{height / scale || 0}px"
    style:scale
    onload={ready}
  ></iframe>
</div>

<style>
  .screen {
    position: relative;
    overflow: hidden;
    min-width: 0;
    min-height: 0;
  }

  iframe {
    position: absolute;
    border: 0;
    opacity: 0;
    transform-origin: 0 0;
    transition: opacity 300ms ease-out;
  }

  .loaded {
    opacity: 1;
  }
</style>
