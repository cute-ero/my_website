<script lang="ts">
  import { onMount } from 'svelte';
  import { followPushes, scrollsInside } from '../lib/pushes';
  import Breader from './Breader.svelte';
  import { glide, setStep } from './glide';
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

  let film: HTMLElement;

  // Told by how far the page is scrolled, as in a glide the windows are still seen on their way.
  function look() {
    here = Math.round(scrollY / innerHeight);
  }

  function show(index: number) {
    if (WINDOWS[index]) glide(film, index * innerHeight);
  }

  function step(way: number) {
    look();
    show(here + way);
  }

  setStep(step);

  const KEYS: Record<string, number> = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };

  // The keys that scroll a page lead from window to window too.
  function onkeydown(event: KeyboardEvent) {
    const isShortcut = event.metaKey || event.ctrlKey || event.altKey;
    const pressed = event.target as Element;
    let way = KEYS[event.key];
    if (!way || isShortcut || event.defaultPrevented) return;
    if (event.key === ' ' && event.shiftKey) way = -1;
    if (event.key === ' ' && pressed.closest('button')) return;
    if (pressed.closest('input, select, textarea') || scrollsInside(pressed, way)) return;
    event.preventDefault();
    if (!event.repeat) step(way);
  }

  onMount(() => {
    document.getElementById(`showcase/${open}`)?.scrollIntoView({ behavior: 'instant' });
    look();
  });

  $effect(() => followPushes(window, step));
</script>

<svelte:window onscroll={look} {onkeydown} />

<div class="room">
  <!-- Where the page rests. The windows cannot say it: in a glide Safari would hold on to the one it still
       sees, and go back to it at the next press. -->
  {#each WINDOWS as { id }, i (id)}<i style:top="{i * 100}vh"></i>{/each}
  <div class="film" bind:this={film}>
    {#each WINDOWS as { id, Window }, i (id)}
      <div {id} class={['stop', { here: i === here }]}><Window /></div>
    {/each}
  </div>
</div>

<style>
  /* A push of the wheel or a key glides to the next window (glide.ts). The bar and a finger scroll
     freely, and rest on a window too. */
  :global(html:has(.stop)) {
    scroll-snap-type: y mandatory;
  }

  /* What glides may not make the page longer. */
  .room {
    position: relative;
    overflow-y: clip;
  }

  i {
    position: absolute;
    inset-inline: 0;
    height: 100vh;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  /* Its picture is ready before the first push, so that starts at once. */
  .film {
    will-change: translate;
  }

  .stop {
    display: grid;
    place-items: center;
    min-height: 100vh;
    padding-top: var(--cell);
  }
</style>
