<script lang="ts">
  import Home from './home/Home.svelte';
  import { readPlace } from './lib/place';
  import Showcase from './showcase/Showcase.svelte';
  import Nav from './site/Nav.svelte';

  let place = $state(readPlace(location.hash));

  function go() {
    place = readPlace(location.hash);
    scrollTo({ top: 0, behavior: 'instant' });
  }
</script>

<svelte:window onhashchange={go} />

<Nav part={place.part} />
<main>
  {#if place.part === 'home'}
    <Home open={place.item} />
  {:else if place.part === 'showcase'}
    <Showcase />
  {/if}
</main>
