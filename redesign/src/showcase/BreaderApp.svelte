<script lang="ts" module>
  // Whoever has touched the app once knows that it can be.
  let wasTried = $state(false);
</script>

<script lang="ts">
  import { onMount } from 'svelte';
  import type { Ask, ServerName } from '../diagrams/asks';
  import { isPhone } from '../lib/phone';
  import { followPushes } from '../lib/pushes';
  import { getStep } from './glide';
  import { changeBreader } from './inBreader';
  import Try from './Try.svelte';

  // Breader itself, its own code, with a pretend server of its own (demo/). It is drawn at the
  // width of a real screen and made smaller to fit, so it lays itself out as it does there.
  let {
    screenWidth,
    off = [],
    onask,
    ontouch,
    onuse,
  }: {
    screenWidth: number;
    off?: ServerName[];
    onask?: (ask: Ask) => void;
    ontouch?: () => void;
    onuse?: () => void;
  } = $props();

  // From window to window, which only the wide showcase has. A phone's page scrolls by itself, also when a
  // mouse is over the app.
  const step = isPhone.current ? undefined : getStep();

  let frame: HTMLIFrameElement;
  let width = $state(0);
  let height = $state(0);
  let isLoaded = $state(false);
  // Nothing on this site moves before it is touched, so what the app asks as it opens is not told.
  let isTouched = false;
  // Where the one book in the library lies in the app, once it is there.
  let book = $state.raw<DOMRect>();

  // On a phone the app has the room it has there, so it is drawn at its real size.
  const drawnWidth = $derived(isPhone.current ? width : screenWidth);
  const scale = $derived(drawnWidth ? width / drawnWidth : 1);

  /** Where the book lies on this page. */
  const place = $derived.by(() => {
    if (!book) return undefined;
    const { left, top, right, bottom } = book;
    return { left: left * scale, top: top * scale, right: right * scale, bottom: bottom * scale };
  });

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
    changeBreader(frame.contentDocument!);
    const touch = () => {
      isTouched = true;
      ontouch?.();
    };
    frame.contentWindow!.addEventListener('pointerdown', touch, true);
    frame.contentWindow!.addEventListener('keydown', touch, true);
    // A finger that only scrolls past did not try anything.
    const tryOut = () => {
      wasTried = true;
      onuse?.();
    };
    frame.contentWindow!.addEventListener('click', tryOut, true);
    frame.contentWindow!.addEventListener('keydown', tryOut, true);
    tellOff();
    if (!wasTried) findBook(frame.contentDocument!);
  }

  // The app draws its library a moment after it has loaded. With more than one book there, the
  // visitor put one in, and needs no arrow.
  function findBook(app: Document) {
    const look = () => {
      const books = app.querySelectorAll('.hero');
      if (books.length === 0) return;
      watch.disconnect();
      if (books.length === 1) sizes.observe(books[0]);
    };
    const sizes = new ResizeObserver(([{ target }]) => (book = target.getBoundingClientRect()));
    const watch = new MutationObserver(look);
    watch.observe(app.body, { childList: true, subtree: true });
    look();
  }

  $effect(() => {
    if (isLoaded && step) return followPushes(frame.contentWindow!, step);
  });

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
    style:width="{drawnWidth}px"
    style:height="{height / scale || 0}px"
    style:scale
    onload={ready}
  ></iframe>
  {#if place && !wasTried}<Try book={place} room={width} />{/if}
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
