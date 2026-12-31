<script lang="ts">
  import type { Snippet } from 'svelte';
  import Tabs from './Tabs.svelte';

  // `foot` is one button on the lower edge of the window, half on it and half on the blocks.
  interface Props {
    name: string;
    tabs: string[];
    open: string;
    children: Snippet;
    foot?: Snippet;
  }

  let { name, tabs, open = $bindable(), children, foot }: Props = $props();
</script>

<!-- Everything in the showcase is a window standing on five blocks of color. -->
<section class={{ footed: foot }}>
  <i class="gold" style:inset="0 66% 50% 0"></i>
  <i class="ink" style:inset="0 33% 50% 34%"></i>
  <i class="red" style:inset="0 0 50% 67%"></i>
  <i class="red" style:inset="50% 58% 0 0"></i>
  <i class="gold" style:inset="50% 0 0 42%"></i>

  <div class="window">
    <header>
      <h1>{name}</h1>
      <Tabs names={tabs} bind:open />
    </header>
    {@render children()}
  </div>
  {#if foot}<div class="foot">{@render foot()}</div>{/if}
</section>

<style>
  section {
    --below: calc(var(--cell) * 1.25);
    --edge: 0.5rem;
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
    inset: var(--cell) calc(var(--cell) * 1.5) var(--below);
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    background: var(--page);
    background-clip: padding-box;
    border: var(--edge) solid color-mix(in srgb, var(--page) 55%, transparent);
    border-radius: 2.5rem;
    corner-shape: squircle;
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 4.25rem;
    padding: 1rem 2.25rem 0.75rem 2rem;
  }

  h1 {
    font-size: var(--size-title);
    letter-spacing: -0.03em;
  }

  /* Its middle lies on the edge of the window. */
  .foot {
    position: absolute;
    bottom: calc(var(--below) + var(--edge));
    left: 50%;
    translate: -50% 50%;
  }

  /* What is in the window ends above the button. */
  .footed .window {
    padding-bottom: 1.75rem;
  }
</style>
