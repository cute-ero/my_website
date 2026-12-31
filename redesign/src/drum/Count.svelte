<script lang="ts">
  import type { Facts } from './facts.svelte';

  // How many facts there are, and which one shows.
  let { facts }: { facts: Facts } = $props();

  const all = $derived(facts.item.points);
</script>

<div class="ticks" role="img" aria-label="{facts.at + 1} of {all.length}">
  {#each all as text, i (text)}<i class={{ on: i === facts.at }}></i>{/each}
</div>

<style>
  .ticks {
    display: flex;
    gap: 0.375rem;
  }

  i {
    flex: 1;
    height: 0.1875rem;
    background: var(--faint);
    border-radius: 0.125rem;
    transition: background-color var(--hover);
  }

  .on {
    background: var(--ink);
  }
</style>
