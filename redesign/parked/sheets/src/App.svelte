<script lang="ts">
  import { FONTS, readFont, readPlace } from './lib/place';
  import type { Font, Places } from './lib/place';
  import { zoomFor } from './lib/zoom';
  import Site from './Site.svelte';

  const FONT_NAMES: Record<Font, string> = {
    cover: 'Overpass Mono',
    serif: 'Newsreader',
    grotesk: 'Hanken Grotesk',
    wide: 'Archivo',
  };

  let font = $state(readFont(location.search));
  const first = readPlace(location.hash);
  let page = $state(first.page);
  // Where each page was last, so a page that is leaving still shows its own place.
  let places = $state.raw<Places>({ [first.page]: first });
  let barOpen = $state(false);
  let width = $state(innerWidth);
  let height = $state(innerHeight);

  function follow() {
    const place = readPlace(location.hash);
    places = { ...places, [place.page]: place };
    page = place.page;
  }

  function show(next: Font) {
    font = next;
    history.replaceState(null, '', `?font=${next}${location.hash}`);
  }
</script>

<svelte:window bind:innerWidth={width} bind:innerHeight={height} onhashchange={follow} />

<div class="app" data-font={font} style:zoom={zoomFor(width, height)}>
  <div class="stage">
    <Site {page} {places} />
  </div>

  <!-- For picking a font only. It goes away once one is picked. -->
  <div class="bar" role="toolbar" aria-label="Fonts">
    {#if barOpen}
      {#each FONTS as option (option)}
        <button
          aria-label={FONT_NAMES[option]}
          title={FONT_NAMES[option]}
          aria-pressed={font === option}
          onclick={() => show(option)}
        >
          <span data-font={option}>Aa</span>
        </button>
      {/each}
    {/if}
    <button
      aria-label={barOpen ? 'Hide fonts' : 'Show fonts'}
      title={barOpen ? 'Hide fonts' : 'Show fonts'}
      aria-expanded={barOpen}
      onclick={() => (barOpen = !barOpen)}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d={barOpen ? 'M6 4l4 4-4 4' : 'M10 4L6 8l4 4'} />
      </svg>
    </button>
  </div>
</div>

<style>
  .app {
    height: 100%;
    font-family: var(--text);
    font-size: var(--size-text);
    font-weight: var(--text-weight);
    line-height: 1.4;
  }

  .stage {
    position: relative;
    height: 100%;
    container-type: size;
    overflow: hidden;
  }

  .bar {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    color: #6f6f7c;
  }

  .bar button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    transition: color var(--hover);
  }

  .bar button:hover,
  .bar button[aria-pressed='true'] {
    color: var(--white);
  }

  .bar span {
    font-family: var(--display);
    font-size: 17px;
    font-stretch: var(--display-stretch);
    font-weight: var(--display-weight);
  }

  .bar path {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
