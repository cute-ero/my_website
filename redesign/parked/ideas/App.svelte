<script lang="ts">
  import { FONTS, IDEA_COUNT, readLook, readPage, writeLook } from './lib/looks';
  import type { Font, Look } from './lib/looks';
  import { IDEAS as EXPERIENCE } from './pages/experience/ideas';
  import { IDEAS as PROJECTS } from './pages/projects/ideas';
  import { IDEAS as SCRATCHPAD } from './pages/scratchpad/ideas';
  import Site from './Site.svelte';

  const FONT_NAMES: Record<Font, string> = {
    cover: 'Overpass Mono',
    serif: 'Newsreader',
    grotesk: 'Hanken Grotesk',
    wide: 'Archivo',
  };
  const IDEA_NAMES = {
    home: ['Block', 'Pinwheel', 'On the card'],
    experience: EXPERIENCE.map((idea) => idea.name),
    projects: PROJECTS.map((idea) => idea.name),
    scratchpad: SCRATCHPAD.map((idea) => idea.name),
  };
  const NUMBERS = Array.from({ length: IDEA_COUNT }, (_, index) => index + 1);

  let look = $state(readLook(location.search));
  let page = $state(readPage(location.hash));
  let barOpen = $state(true);

  function show(next: Look) {
    look = next;
    history.replaceState(null, '', writeLook(next) + location.hash);
  }
</script>

<svelte:window onhashchange={() => (page = readPage(location.hash))} />

<div class="app" data-font={look.font}>
  <div class="stage">
    <Site {page} {look} />
  </div>

  {#if barOpen}
    <div class="bar" role="toolbar" aria-label="Design options">
      <div class="group">
        {#each NUMBERS as number (number)}
          <button aria-pressed={look[page] === number} onclick={() => show({ ...look, [page]: number })}>
            {IDEA_NAMES[page][number - 1]}
          </button>
        {/each}
      </div>
      <div class="group">
        {#each FONTS as font (font)}
          <button
            class="square"
            aria-label={FONT_NAMES[font]}
            title={FONT_NAMES[font]}
            aria-pressed={look.font === font}
            onclick={() => show({ ...look, font })}
          >
            <span class="sample" data-font={font}>Aa</span>
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <button
    class="fold"
    aria-label={barOpen ? 'Hide options' : 'Show options'}
    aria-expanded={barOpen}
    onclick={() => (barOpen = !barOpen)}
  >
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d={barOpen ? 'M4 6l4 4 4-4' : 'M4 10l4-4 4 4'} />
    </svg>
  </button>
</div>

<style>
  .app {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    height: 100%;
    font-family: var(--text);
    font-size: var(--size-text);
    font-weight: var(--text-weight);
    line-height: 1.4;
  }

  .stage {
    position: relative;
    container-type: size;
    overflow: hidden;
  }

  /* The bar belongs to the review, not to the site, so it keeps one look. */
  .bar {
    display: flex;
    justify-content: center;
    gap: var(--space-8);
    padding: var(--space-2);
    background: #111118;
    color: var(--white);
    font-family: 'Hanken Grotesk Variable', sans-serif;
    font-size: 14px;
    font-weight: 500;
  }

  .group {
    display: flex;
    gap: var(--space-1);
  }

  .bar button {
    height: 36px;
    padding: 0 var(--space-4);
    border-radius: var(--corner-sm);
    transition: background-color var(--hover);
  }

  .bar button:hover {
    background: #2a2a38;
  }

  .bar button[aria-pressed='true'] {
    background: #444456;
  }

  .bar .square {
    display: grid;
    place-items: center;
    width: 44px;
    padding: 0;
  }

  .sample {
    font-family: var(--display);
    font-size: 18px;
    font-stretch: var(--display-stretch);
    font-weight: var(--display-weight);
  }

  .fold {
    position: absolute;
    right: var(--space-2);
    bottom: var(--space-2);
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: var(--corner-sm);
    background: #111118;
    color: var(--white);
    transition: background-color var(--hover);
  }

  .fold:hover {
    background: #444456;
  }

  .fold path {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
