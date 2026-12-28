<script lang="ts">
  import { flushSync, onMount } from 'svelte';
  import Home from './home/Home.svelte';
  import { NAME } from './lib/content';
  import { innerAddress } from './lib/follow';
  import { blogById } from './lib/notes';
  import { endPageDots, playPageDots } from './lib/pageDots';
  import { isSamePage, readPlace, type Place } from './lib/place';
  import { turn, turnOf } from './lib/turn';
  import Blog from './scratchpad/Blog.svelte';
  import Scratchpad from './scratchpad/Scratchpad.svelte';
  import Showcase from './showcase/Showcase.svelte';
  import Nav from './site/Nav.svelte';

  const placeNow = () => readPlace(location.pathname + location.hash);

  let place = $state.raw(placeNow());
  const blog = $derived(blogById(place.blog));

  // The blog that was open last, so the list on the scratchpad shows it.
  let lastBlog = $state(placeNow().blog);

  // How far each page in the history was scrolled is kept with it. The browser would go there by
  // itself, but too early: during a turn the page is not there yet.
  function keepTop() {
    history.replaceState({ ...history.state, top: scrollY }, '');
  }

  function scrollToKept(top: number | undefined) {
    if (top !== undefined) scrollTo({ top, behavior: 'instant' });
  }

  onMount(() => {
    history.scrollRestoration = 'manual';
    const top = history.state?.top;
    scrollToKept(top);
    // The lines are a little longer or shorter once the font is there.
    document.fonts.ready.then(() => scrollToKept(top));
  });

  // Another page starts at its top, or where it was left. In the showcase the browser itself glides
  // to the window.
  function show(next: Place, top?: number) {
    if (!isSamePage(place, next)) scrollTo({ top: 0, behavior: 'instant' });
    flushSync(() => (place = next));
    scrollToKept(top);
  }

  function go(top?: number) {
    endPageDots();
    const next = placeNow();
    lastBlog = next.blog ?? place.blog;
    const name = turnOf(place, next);
    if (name === 'blog') {
      playPageDots(() => show(next, top));
    } else if (name) {
      turn(name, () => show(next, top));
    } else {
      show(next, top);
    }
  }

  function onclick(event: MouseEvent) {
    const address = innerAddress(event);
    if (!address) return;
    event.preventDefault();
    const isHere = address === location.pathname + location.hash;
    if (isHere) {
      scrollTo({ top: 0 });
      return;
    }
    history.pushState({ isInside: true }, '', address);
    go();
  }
</script>

<svelte:head><title>{blog ? `${blog.name} | ${NAME}` : NAME}</title></svelte:head>
<svelte:window onpopstate={({ state }) => go(state?.top)} onscrollend={keepTop} {onclick} />

<Nav part={place.part} />
<main>
  {#if place.part === 'home'}
    <Home open={place.item} />
  {:else if place.part === 'showcase'}
    <Showcase open={place.item} />
  {:else if blog}
    <Blog {blog} />
  {:else}
    <Scratchpad open={place.item} {lastBlog} />
  {/if}
</main>
