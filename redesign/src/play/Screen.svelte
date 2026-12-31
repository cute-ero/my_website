<script lang="ts">
  import type { Snippet } from 'svelte';
  import Words from '../showcase/pde/Words.svelte';

  // One thing to play with, as big as the phone. What is played with goes to the edges.
  let { name, text, id, children }: { name: string; text: string; id?: string; children: Snippet } = $props();
</script>

<section {id} class="screen">
  <div class="words">
    <h2>{name}</h2>
    <Words {text} />
  </div>
  <div class="stage">{@render children()}</div>
</section>

<style>
  .screen {
    display: grid;
    grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
    gap: 1.25rem;
    position: relative;
    height: 100vh;
    /* What is on it always ends over Safari's bar, whether that is big or small. */
    padding: var(--head, 1.25rem) 0 calc(100vh - 100svh);
    background: var(--page);
  }

  /* Where the page rests, as in Play.svelte. */
  .screen::before {
    content: '';
    position: absolute;
    top: 0;
    height: 1px;
    width: 1px;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .words {
    display: grid;
    gap: 0.5rem;
    max-width: calc(34rem + var(--side) * 2);
    padding-inline: var(--side);
  }

  h2 {
    font-size: var(--size-title);
    font-weight: 700;
    line-height: 1.2;
  }

  .words > :global(p) {
    font-size: var(--size-text);
  }

  .stage {
    position: relative;
    min-height: 0;
    overflow: clip;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* On its side a phone has no room under the words, so they stand beside it. */
  @media (max-height: 29.9rem) {
    .screen {
      grid-template: minmax(0, 1fr) / minmax(0, 2fr) minmax(0, 3fr);
      /* There Safari's bars take a third of the height, so what is on it grows when they go. */
      padding-bottom: calc(100vh - 100dvh);
    }

    .words {
      align-content: start;
      padding-right: 0;
    }

    .stage {
      --side: 1rem;
    }
  }
</style>
