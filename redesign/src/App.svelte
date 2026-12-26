<script lang="ts">
  import { flushSync } from 'svelte';
  import Home from './home/Home.svelte';
  import { readPlace, type Place } from './lib/place';
  import { isTurn, turn } from './lib/turn';
  import Showcase from './showcase/Showcase.svelte';
  import Nav from './site/Nav.svelte';

  let place = $state(readPlace(location.hash));

  // Another page starts at its top. In the showcase the browser itself glides to the window.
  function show(next: Place) {
    if (next.part !== place.part) scrollTo({ top: 0, behavior: 'instant' });
    flushSync(() => (place = next));
  }

  function go() {
    const next = readPlace(location.hash);
    if (isTurn(place, next)) {
      turn(() => show(next));
    } else {
      show(next);
    }
  }
</script>

<svelte:window onhashchange={go} />

<Nav part={place.part} />
<main>
  {#if place.part === 'home'}
    <Home open={place.item} />
  {:else if place.part === 'showcase'}
    <Showcase open={place.item} />
  {/if}
</main>
