<script lang="ts">
  import { onMount } from 'svelte';
  import Breader from './Breader.svelte';
  import Pde from './Pde.svelte';

  // The window to open on, from the address. Without one it is the first.
  let { open }: { open?: string } = $props();

  // Every window gets a screen of its own, in this order. Add the next one here. The id is its
  // address, so a link to it scrolls there without any help.
  const WINDOWS = [
    { id: 'showcase', Window: Breader },
    { id: 'showcase/pde', Window: Pde },
  ];

  // The window on screen. It is the one that turns into home, and back.
  let here = $state(0);

  function look() {
    const long = document.documentElement.scrollHeight / WINDOWS.length;
    here = Math.round(scrollY / long);
  }

  onMount(() => {
    document.getElementById(`showcase/${open}`)?.scrollIntoView({ behavior: 'instant' });
    look();
  });
</script>

<svelte:window onscroll={look} />

{#each WINDOWS as { id, Window }, i (id)}
  <div {id} class={['stop', { here: i === here }]}><Window /></div>
{/each}

<style>
  /* Scrolling glides from one window to the next and always rests on one. */
  :global(html:has(.stop)) {
    scroll-snap-type: y mandatory;
  }

  .stop {
    display: grid;
    place-items: center;
    min-height: 100vh;
    padding-top: var(--cell);
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }
</style>
