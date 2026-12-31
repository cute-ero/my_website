<script lang="ts">
  import { NAME } from '../../src/lib/content';
  import Sound from '../../src/site/Sound.svelte';
  import ThemeToggle from '../../src/site/ThemeToggle.svelte';

  // The color it stands on, like 'on-gold'.
  let { ground }: { ground?: string } = $props();

  // The page with all five phones changed the mode, so the sun has to be drawn again.
  let changes = $state(0);
</script>

<svelte:window onstorage={() => (changes += 1)} />

<header class={ground}>
  <a href="/#home">{NAME}</a>
  <div class="tools">
    {#key changes}<ThemeToggle />{/key}
    <Sound />
  </div>
</header>

<style>
  header {
    position: absolute;
    inset: 0 0 auto;
    z-index: 3;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: var(--top);
    padding-inline: var(--side);
  }

  a {
    padding-block: 0.75rem;
    font-size: var(--size-lead);
    font-weight: 700;
  }

  .tools {
    display: flex;
    margin-right: -0.8125rem;
  }

  .tools :global(button) {
    padding: 0.8125rem;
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
</style>
