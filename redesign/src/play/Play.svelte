<script lang="ts" module>
  let wasStarted = false;
</script>

<script lang="ts">
  import { onMount } from 'svelte';
  import { areAwayAfter } from '../lib/away';
  import { afterTurn } from '../lib/turn';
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
  // Which swipe the page rests on. Breader has the first two, and every screen after it has one.
  let swipe = $state(0);
  // The one on the screen, which is what turns into another page, and back.
  const here = $derived(Math.max(0, swipe - 1));

  // A page that has not moved for so long rests, in milliseconds.
  const REST = 150;
  let isMoving = false;
  let resting: ReturnType<typeof setTimeout>;

  // The first time, the app takes a moment to start, and a page that is turning would stand still.
  const start = wasStarted ? undefined : afterTurn();
  wasStarted = true;

  function look() {
    const { top, bottom } = app.getBoundingClientRect();
    const isTaken = top < innerHeight / 2 && bottom > innerHeight / 2;
    const end = document.documentElement.scrollHeight - innerHeight;
    links.areAway = areAwayAfter(links.areAway, { top: scrollY, before, end, isTaken });
    before = scrollY;
    swipe = Math.round(scrollY / app.offsetHeight);
  }

  /** Puts the page back on its screen, if it rests between two. */
  function putRight(behavior?: ScrollBehavior) {
    clearTimeout(resting);
    const top = swipe * app.offsetHeight;
    if (Math.abs(scrollY - top) > 2) scrollTo({ top, behavior });
  }

  function onscroll() {
    isMoving = true;
    look();
  }

  function onscrollend() {
    isMoving = false;
    putRight();
  }

  // Safari makes the screen taller and shorter with its own bar, and then leaves a resting page between
  // two screens. The bar moves a moment before the page tells that a finger pulls it, so this waits: a page
  // put back under a finger jumps, and brings the links up over Breader's own bar.
  function onresize() {
    clearTimeout(resting);
    resting = setTimeout(() => {
      if (!isMoving) putRight('instant');
    }, REST);
  }

  onMount(() => {
    document.getElementById(`showcase/${open}`)?.scrollIntoView({ behavior: 'instant' });
    look();
    return () => {
      clearTimeout(resting);
      links.areAway = false;
    };
  });
</script>

<svelte:window {onscroll} {onscrollend} {onresize} />

<div class="play">
  <div class="first" id="showcase">
    <div class="top">
      <h1>Breader</h1>
      <Go href="https://breader.site" name="Open" />
    </div>
    <div class={['app', { here: here === 0 }]} bind:this={app}>
      {#await start then}
        <BreaderApp screenWidth={SCREEN_OF_PHONE} onuse={() => whole.scrollIntoView()} />
      {/await}
    </div>
    <div class="whole" bind:this={whole}></div>
  </div>
  <div class="job">
    <p>Precision Design & Engineering</p>
    <Welga isHere={here === 1} />
    <Memory isHere={here === 2} />
    <Plate isHere={here === 3} />
    <Calls isHere={here === 4} />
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
     screen, as on a phone of its own. */
  .first {
    position: relative;
    height: 200vh;
    height: 200dvh;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .whole {
    position: absolute;
    top: 50%;
    height: 50%;
    width: 1px;
    pointer-events: none;
    scroll-snap-align: start;
    scroll-snap-stop: always;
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
