<script lang="ts">
  import { EXPERIENCE, itemOf, PROJECTS } from '../lib/glance';
  import Names from './Names.svelte';
  import Summary from './Summary.svelte';

  // The id of the job or project that is open, from the address.
  let { open }: { open?: string } = $props();

  const item = $derived(itemOf(open));
</script>

<div class="home">
  <Names title="Experience" items={EXPERIENCE} chosen={item} gap="2.125rem" />
  <Summary {item} />
  <Names title="Projects" items={PROJECTS} chosen={item} gap="2.375rem" />
</div>

<style>
  /* Three boxes in the middle of a screen that never scrolls. */
  .home {
    display: grid;
    grid-template: calc(var(--cell) * 15.5) / 9.75fr 14.5fr 9.75fr;
    align-content: center;
    gap: var(--cell);
    width: calc(var(--cell) * 36);
    height: 100vh;
    margin-inline: auto;
  }
</style>
