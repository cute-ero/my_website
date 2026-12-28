<script lang="ts">
  import { NAME } from '../lib/content';
  import { addressOf, PARTS, type Part } from '../lib/place';
  import Sound from './Sound.svelte';
  import ThemeToggle from './ThemeToggle.svelte';

  let { part }: { part: Part } = $props();
</script>

<header>
  <a class="name" href={addressOf('home')}>{NAME}</a>
  <div class="tools">
    <ThemeToggle />
    <Sound />
  </div>
  <nav>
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

  .tools :global(button:hover) {
    color: var(--red-text);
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

  nav a:hover,
  nav a[aria-current] {
    color: var(--red-text);
  }
</style>
