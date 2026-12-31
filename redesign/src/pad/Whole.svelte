<script lang="ts">
  import type { Snippet } from 'svelte';

  // One color over the whole screen. It breaks into dots when a blog opens (grains.ts).
  // Only its words scroll, so the dots know where they end (`.scrolls`, lib/letters.ts). `grown` is what a tile
  // turns into (pad.css).
  let { ground, children, foot }: { ground: string; children: Snippet; foot: Snippet } = $props();
</script>

<section class={['whole grown', ground]}>
  <div class="words scrolls">{@render children()}</div>
  <footer>{@render foot()}</footer>
</section>

<style>
  section {
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    height: 100vh;
    height: 100svh;
    padding: var(--top) var(--side) var(--dock);
    background: var(--page);
  }

  /* Wider than its words, so the line around a row that has the focus is not cut off. */
  .words {
    padding: 0.75rem 0.5rem 0;
    margin-inline: -0.5rem;
    overflow: hidden auto;
    scrollbar-width: none;
  }

  footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 4rem;
    white-space: nowrap;
  }

  /* As tall as a finger needs. */
  footer > :global(a) {
    min-height: 3rem;
  }

  /* There is room for it beside the floating links, and on a phone that lies on its side none over them. */
  @media (width >= 40rem) {
    section {
      padding-bottom: 0;
    }

    footer {
      min-height: var(--dock);
    }
  }
</style>
