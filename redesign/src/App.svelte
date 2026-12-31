<script lang="ts">
  import { flushSync, onMount } from 'svelte';
  import Drum from './drum/Drum.svelte';
  import Home from './home/Home.svelte';
  import { NAME } from './lib/content';
  import { innerAddress } from './lib/follow';
  import { blogById } from './lib/notes';
  import { endPageDots, playPageDots } from './lib/pageDots';
  import { isPhone } from './lib/phone';
  import { readPlace, type Place } from './lib/place';
  import { endTurn, turn, turnOf } from './lib/turn';
  import { playGrains } from './pad/grains';
  import './pad/pad.css';
  import Pad from './pad/Pad.svelte';
  import { phoneTurnOf, sectionAt, tileOf } from './pad/places';
  import Play from './play/Play.svelte';
  import Blog from './scratchpad/Blog.svelte';
  import { groundOf } from './scratchpad/grounds';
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

  // On a phone, the section whose tile grows or shrinks in this turn.
  let tile = $state.raw(tileOf(placeNow(), placeNow()));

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

  /** How one place changes into another. Without a change the page stays as it is. */
  function changeOf(from: Place, to: Place) {
    return isPhone.current ? phoneTurnOf(from, to) : turnOf(from, to);
  }

  /** Puts the page of the address in place. A turn does this a moment after the click, and the address may
      lead somewhere else again by then. */
  function show() {
    const next = placeNow();
    const isNew = changeOf(place, next) !== undefined;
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
    const before = scrollY;
    scrollTo({ top: 0, behavior: 'instant' });
    flushSync(() => (place = next));
    scrollToKept(top ?? start);
    // On a phone the name scrolls with the page, so it comes from where it was on the last one (pad.css).
    document.documentElement.style.setProperty('--name-from', `${scrollY - before}px`);
  }

  function go() {
    endPageDots();
    const next = placeNow();
    const change = changeOf(place, next);
    lastBlog = next.blog ?? place.blog;
    if (change === 'dots') {
      changeWithDots(next);
    } else if (change) {
      flushSync(() => (tile = tileOf(place, next)));
      turn(change, show);
    } else {
      show();
    }
  }

  function changeWithDots(next: Place) {
    // The page of a blog has no color, so on a phone its section loses its own, or gets it back.
    const isOpening = Boolean(next.blog);
    const hasBlog = isOpening || Boolean(place.blog);
    const section = isPhone.current && hasBlog && (sectionAt(place) ?? sectionAt(next));

    endTurn();
    playPageDots(show);
    if (section) playGrains(groundOf(section), isOpening);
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
<svelte:window onpopstate={go} onscrollendcapture={keepTop} {onclick} />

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
    <Pad open={place.item} {tile} />
  {:else}
    <Scratchpad open={place.item} {lastBlog} />
  {/if}
</main>
