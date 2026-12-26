<script lang="ts">
  import type { Snippet } from 'svelte';

  // What is in the window, and what lies over its edge.
  let { children, over }: { children: Snippet; over?: Snippet } = $props();
</script>

<!-- Everything in the showcase is a window standing on five blocks of color. -->
<section>
  <i class="gold" style:inset="0 66% 50% 0"></i>
  <i class="ink" style:inset="0 33% 50% 34%"></i>
  <i class="red" style:inset="0 0 50% 67%"></i>
  <i class="red" style:inset="50% 58% 0 0"></i>
  <i class="gold" style:inset="50% 0 0 42%"></i>

  <div class="window">{@render children()}</div>
  {@render over?.()}
</section>

<style>
  section {
    position: relative;
    width: calc(var(--cell) * 34);
    height: calc(var(--cell) * 18.5);
  }

  i {
    position: absolute;
    border-radius: 1.75rem;
    corner-shape: squircle;
  }

  .gold {
    background: var(--gold);
  }

  .ink {
    background: var(--ink);
  }

  .red {
    background: var(--red);
  }

  .window {
    position: absolute;
    inset: var(--cell) calc(var(--cell) * 1.5) calc(var(--cell) * 1.25);
    display: grid;
    background: var(--page);
    background-clip: padding-box;
    border: 0.5rem solid color-mix(in srgb, var(--page) 55%, transparent);
    border-radius: 2.5rem;
    corner-shape: squircle;
  }
</style>
