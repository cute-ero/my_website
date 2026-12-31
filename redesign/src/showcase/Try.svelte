<script lang="ts">
  import { fade } from 'svelte/transition';

  // An arrow to the book in the app, so everyone sees that the app is a real one to press. `book` is
  // where the book lies, in pixels from the corner of the app, and `room` how wide the app is.
  let { book, room }: { book: { left: number; top: number; right: number; bottom: number }; room: number } = $props();

  // What the arrow and its words need beside the book. With less they stand under it.
  const NEEDED = 200;

  const isBeside = $derived(room - book.right > NEEDED);
  const left = $derived(isBeside ? book.right : (book.left + book.right) / 2);
  const top = $derived(isBeside ? (book.top + book.bottom) / 2 : book.bottom);
</script>

<p class={{ under: !isBeside }} style:left="{left}px" style:top="{top}px" aria-hidden="true" out:fade={{ duration: 160 }}>
  <svg viewBox="0 0 64 40"><path d="M62 34C40 38 18 30 4 8M3 21L3.5 7L16 12" /></svg>
  Try it!
</p>

<style>
  p {
    position: absolute;
    display: flex;
    gap: 0.625rem;
    align-items: end;
    padding-left: 0.75rem;
    font-size: var(--size-lead);
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
  }

  svg {
    width: 4rem;
    margin-bottom: 0.125rem;
    fill: none;
    stroke: var(--red);
    stroke-width: 2.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .under {
    padding: 0.625rem 0 0;
    translate: -50%;
  }
</style>
