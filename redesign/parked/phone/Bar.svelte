<script lang="ts">
  import { addressOf, PARTS } from '../../src/lib/place';
  import { route } from './route.svelte';

  let { ground }: { ground?: string } = $props();
</script>

<nav class={ground}>
  {#each PARTS as name (name)}
    <a href={addressOf(name)} aria-current={name === route.place.part ? 'true' : undefined}>{name}</a>
  {/each}
</nav>

<style>
  nav {
    position: fixed;
    inset: auto 0 0;
    z-index: 5;
    display: flex;
    justify-content: space-between;
    height: var(--dock);
    padding-inline: calc(var(--side) - min(0.75rem, 2.6vw));
    padding-bottom: env(safe-area-inset-bottom);
    background: var(--page);
  }

  a {
    display: grid;
    align-items: center;
    padding-inline: min(0.75rem, 2.6vw);
    font-size: clamp(0.8125rem, 4.4vw, var(--size-text));
    font-weight: 500;
  }

  a[aria-current] {
    color: var(--red-text);
  }

  /* Red words cannot be read on every color, so there the open one is underlined. */
  nav[class*='on-'] a[aria-current] {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-thickness: 0.125rem;
    text-underline-offset: 0.375rem;
  }
</style>
