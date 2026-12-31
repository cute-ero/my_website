<script lang="ts">
  import { flushSync, onMount } from 'svelte';
  import Drum from './drum/Drum.svelte';
  import Home from './home/Home.svelte';
  import { NAME } from './lib/content';
  import { innerAddress } from './lib/follow';
  import { blogById } from './lib/notes';
  import { endPageDots, playPageDots } from './lib/pageDots';
  import { isPhone } from './lib/phone';
  import { isSamePage, readPlace, type Place } from './lib/place';
  import { endTurn, turn, turnOf } from './lib/turn';
  import './pad/pad.css';
  import Pad from './pad/Pad.svelte';
  import { isNewScreen } from './pad/places';
  import Play from './play/Play.svelte';
  import Blog from './scratchpad/Blog.svelte';
  import Scratchpad from './scratchpad/Scratchpad.svelte';
  import Showcase from './showcase/Showcase.svelte';
  import Nav from './site/Nav.svelte';

  const addressNow = () => location.pathname + location.hash;
  const placeNow = () => readPlace(addressNow());

  let place = $state.raw(placeNow());
  const blog = $derived(blogById(place.blog));

  // The address of the page on the screen. The one of the browser is a moment ahead of it in a turn.
  let shown = addressNow();

  // The blog that was open last, so the list on the scratchpad shows it.
  let lastBlog = $state(placeNow().blog);

  // On a phone the next page is just there, so the second tap of a double tap would press something on it.
  const DOUBLE_TAP = 300;
  let changedAt = -DOUBLE_TAP;

  /** What scrolls: the words of a section on a phone, or else the whole page. Never the copy that the dots
      lay over it. */
  const scroller = () => document.querySelector('#app .whole .scrolls') ?? document.documentElement;

  // How far each page in the history was scrolled is kept with it. The browser would go there by
  // itself, but too early: during a turn the page is not there yet.
  function keepTop() {
    if (shown !== addressNow()) return;
    history.replaceState({ ...history.state, top: scroller().scrollTop }, '');
  }

  function scrollToKept(top: number | undefined) {
    if (top !== undefined) scroller().scrollTo({ top, behavior: 'instant' });
  }

  onMount(() => {
    history.scrollRestoration = 'manual';
    const top = history.state?.top;
    scrollToKept(top);
    // The lines are a little longer or shorter once the font is there.
    document.fonts.ready.then(() => scrollToKept(top));
  });

  /** Whether one place is another page than the other, so it starts at its own top. */
  function isNewPage(from: Place, to: Place) {
    return isPhone.current ? isNewScreen(from, to) : !isSamePage(from, to);
  }

  /** Puts the page of the address in place. A turn does this a moment after the click, and the address may
      lead somewhere else again by then. */
  function show() {
    const next = placeNow();
    const isNew = isNewPage(place, next);
    const top = history.state?.top;
    shown = addressNow();
    if (!isNew) {
      // In the showcase the browser itself glides to the window.
      flushSync(() => (place = next));
      scrollToKept(top);
      return;
    }

    // Another page starts at its top, or where it was left. The showcase opens on its window by itself.
    const start = next.part === 'showcase' ? undefined : 0;
    scrollTo({ top: 0, behavior: 'instant' });
    flushSync(() => (place = next));
    scrollToKept(top ?? start);
    changedAt = performance.now();
  }

  function go() {
    endPageDots();
    const next = placeNow();
    const change = isPhone.current ? undefined : turnOf(place, next);
    lastBlog = next.blog ?? place.blog;
    if (change === 'dots') {
      endTurn();
      playPageDots(show);
    } else if (change) {
      turn(change, show);
    } else {
      show();
    }
  }

  function onclickcapture(event: MouseEvent) {
    if (!isPhone.current || performance.now() - changedAt > DOUBLE_TAP) return;
    event.preventDefault();
    event.stopPropagation();
  }

  function onclick(event: MouseEvent) {
    const address = innerAddress(event);
    if (!address) return;
    event.preventDefault();
    if (address === addressNow()) {
      scrollTo({ top: 0 });
      return;
    }
    keepTop();
    history.pushState({ isInside: true }, '', address);
    go();
  }
</script>

<svelte:head><title>{blog ? `${blog.name} | ${NAME}` : NAME}</title></svelte:head>
<svelte:window onpopstate={go} onscrollendcapture={keepTop} {onclickcapture} {onclick} />

<Nav part={place.part} />
<main>
  {#if place.part === 'home'}
    {#if isPhone.current}
      <Drum open={place.item} />
    {:else}
      <Home open={place.item} />
    {/if}
  {:else if place.part === 'showcase'}
    {#if isPhone.current}
      <Play open={place.item} />
    {:else}
      <Showcase open={place.item} />
    {/if}
  {:else if blog}
    <Blog {blog} />
  {:else if isPhone.current}
    <Pad open={place.item} />
  {:else}
    <Scratchpad open={place.item} {lastBlog} />
  {/if}
</main>
