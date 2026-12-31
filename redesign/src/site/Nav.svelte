<script lang="ts">
  import { NAME } from '../lib/content';
  import { addressOf, PARTS, type Part } from '../lib/place';
  import Sound from './Sound.svelte';
  import { links } from './links.svelte';
  import ThemeToggle from './ThemeToggle.svelte';

  let { part }: { part: Part } = $props();
</script>

<header>
  <a class="name" href={addressOf('home')}>{NAME}</a>
  <div class="tools">
    <ThemeToggle />
    <Sound />
  </div>
  <nav class={{ away: links.areAway }}>
    {#each PARTS as name (name)}
      <a href={addressOf(name)} aria-current={name === part ? 'true' : undefined}>{name}</a>
    {/each}
  </nav>
</header>

<style>
  header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 10;
    display: flex;
    align-items: center;
    height: calc(var(--cell) * 2);
    padding-inline: calc(50% - var(--cell) * 18);
    background: var(--page);
  }

  .name {
    font-size: var(--size-lead);
    font-weight: 700;
  }

  /* In the middle of the page, whatever stands left and right of them. */
  .tools {
    position: absolute;
    left: 50%;
    display: flex;
    gap: 0.25rem;
    translate: -50%;
  }

  .tools :global(button) {
    padding: 0.625rem;
    transition: color var(--hover);
  }

  @media (hover: hover) {
    .tools :global(button:hover),
    nav a:hover {
      color: var(--red-text);
    }
  }

  .tools :global(svg) {
    display: block;
    width: 1.375rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  nav {
    display: flex;
    gap: var(--cell);
    margin-left: auto;
  }

  nav a {
    padding-block: 0.5rem;
    font-weight: 500;
    transition: color var(--hover);
  }

  nav a[aria-current] {
    color: var(--red-text);
  }

  /* As in Breader: the name and the icons scroll away with the page, and the links float over it, at the thumb.
     The name and the icons stand on the color of the page (`--on`, pad.css), and the links look the same everywhere. */
  @media (width < 62rem), (height < 35rem) {
    header {
      position: absolute;
      color: var(--on, var(--ink));
      height: var(--top);
      padding-inline: var(--side);
      background: none;
    }

    .tools {
      position: static;
      gap: 0;
      margin: 0 -0.6875rem 0 auto;
      translate: none;
    }

    .tools :global(button) {
      padding: 0.6875rem;
      /* The color comes from the header, which is the one that changes it. */
      transition: none;
    }

    nav {
      position: fixed;
      bottom: calc(1rem + env(safe-area-inset-bottom));
      left: 50%;
      gap: 0;
      margin: 0;
      padding: 0.125rem 0.375rem;
      color: var(--ink);
      background: var(--page);
      border-radius: 1.125rem;
      corner-shape: squircle;
      box-shadow:
        0 0 0 1px var(--faint),
        0 0.5rem 1.5rem rgb(0 0 0 / 0.16);
      translate: -50%;
      transition:
        translate 320ms var(--glide),
        visibility 320ms;
    }

    nav.away {
      visibility: hidden;
      translate: -50% calc(100% + 2rem + env(safe-area-inset-bottom));
      /* Off at once: with a soft start they still lay over Breader's own bar as it came up under them. */
      transition-duration: 160ms;
      transition-timing-function: ease-out;
    }

    nav a {
      padding: 0.75rem clamp(0.25rem, 2.6vw, 0.875rem);
      transition: none;
      font-size: clamp(0.8125rem, 5vw, var(--size-text));
    }
  }
</style>
