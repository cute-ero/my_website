<script lang="ts">
  import { onMount } from 'svelte';
  import { areAwayAfter } from '../lib/away';
  import BreaderApp from '../showcase/BreaderApp.svelte';
  import { SCREEN_OF_PHONE } from '../showcase/screens';
  import Go from '../site/Go.svelte';
  import { links } from '../site/links.svelte';
  import Calls from './Calls.svelte';
  import Memory from './Memory.svelte';
  import Plate from './Plate.svelte';
  import Welga from './Welga.svelte';

  // The showcase of a phone. It has nothing of the wide one's windows: every thing is as big as the
  // screen, and a finger plays with it. One swipe leads to the next.
  let { open }: { open?: string } = $props();

  let app: HTMLElement;
  let whole: HTMLElement;
  let before = 0;

  // How long all of Breader stays on the screen by itself after a tap, in milliseconds.
  const HOLD = 1000;
  let heldUntil = 0;

  function onscroll() {
    const { top, bottom } = app.getBoundingClientRect();
    const isTaken = top < innerHeight / 2 && bottom > innerHeight / 2;
    const end = document.documentElement.scrollHeight - innerHeight;
    links.areAway = areAwayAfter(links.areAway, { top: scrollY, before, end, isTaken });
    before = scrollY;
  }

  /** Brings all of Breader on the screen, with its own bar. At once: Safari drops a glide when the app changes
      under it, as it does when a book opens. */
  function showWhole() {
    heldUntil = performance.now() + HOLD;
    hold();
  }

  // The page may still have been gliding when the tap came, and Chrome ends that glide after it. So for a
  // moment the page is put back, unless a finger moves it on.
  function hold() {
    if (performance.now() < heldUntil) whole.scrollIntoView({ behavior: 'instant' });
  }

  function letGo() {
    heldUntil = 0;
  }

  onMount(() => {
    document.getElementById(`showcase/${open}`)?.scrollIntoView({ behavior: 'instant' });
    onscroll();
    return () => {
      links.areAway = false;
    };
  });
</script>

<svelte:window {onscroll} onscrollend={hold} onresize={hold} onpointerdown={letGo} />

<div class="play">
  <!-- A tap on the name or beside it counts too. One in the app is heard there. -->
  <div class="first" id="showcase" role="presentation" onclick={showWhole}>
    <i></i>
    <div class="top">
      <h1>Breader</h1>
      <Go href="https://breader.site" name="Open" />
    </div>
    <div class="app" bind:this={app}>
      <BreaderApp screenWidth={SCREEN_OF_PHONE} ontouch={letGo} onuse={showWhole} />
    </div>
    <i class="whole" bind:this={whole}></i>
  </div>
  <div class="job">
    <p>Precision Design & Engineering</p>
    <Welga />
    <Memory />
    <Plate />
    <Calls />
  </div>
</div>

<style>
  :global(html:has(.play)) {
    scroll-snap-type: y mandatory;
  }

  :global(main:has(.play)) {
    padding: 0;
  }

  /* Two swipes long. On the first one the app slides up over its name and rests, and then has the whole
     screen, as on a phone of its own.
     Safari's bar grows on the way up. What is in `vh` keeps its size then, so no screen moves under the finger.
     Only the app is in `dvh`, as its own bar has to stand over that of Safari. */
  .first {
    position: relative;
    height: 200vh;
  }

  /* Where the page rests. It cannot be a whole screen: inside one that is taller than what is seen of it, Safari
     would rest anywhere. */
  i {
    position: absolute;
    top: 0;
    height: 1px;
    width: 1px;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .whole {
    top: 50%;
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--top) var(--side) 0.75rem;
  }

  h1 {
    font-size: var(--size-title);
    font-weight: 700;
  }

  .app {
    position: sticky;
    top: 0;
    display: grid;
    height: 100vh;
    height: 100dvh;
    background: var(--page);
  }

  /* Whose work the next screens are. It stays over them while they go by. */
  .job {
    --head: 3.5rem;
    /* What the name paints over itself (below) may not lie over Breader while it comes up from under it. */
    overflow: clip;
  }

  .job > p {
    position: sticky;
    top: 0;
    z-index: 2;
    height: 2.75rem;
    margin-bottom: -2.75rem;
    padding: 0.875rem var(--side) 0;
    overflow: hidden;
    color: var(--quiet);
    background: var(--page);
    /* Safari shows what is over the page behind the clock. Two, as one would leave a gap over the name. */
    box-shadow:
      0 -2.5rem var(--page),
      0 -5rem var(--page);
    font-size: min(var(--size-small), 5vw);
    white-space: nowrap;
  }
</style>
