<script lang="ts">
  import { EXPERIENCE, itemOf, PROJECTS, type Item } from '../lib/glance';
  import Names from '../site/Names.svelte';
  import Summary from './Summary.svelte';

  // The id of the job or project that is open, from the address.
  let { open }: { open?: string } = $props();

  const item = $derived(itemOf(open));

  function rowOf({ id, name, about }: Item) {
    const isOpen = id === item?.id;
    // A second click goes back to About Me.
    return { href: isOpen ? '/#home' : `/#home/${id}`, name, text: about, isOpen };
  }
</script>

<!-- What is pressed opens in the middle. Phones have a home of their own (src/drum/). -->
<div class="home">
  <Names title="Experience" rows={EXPERIENCE.map(rowOf)} gap="2.125rem" />
  <Summary {item} />
  <Names title="Projects" rows={PROJECTS.map(rowOf)} gap="2.375rem" />
</div>

<style>
  /* Three boxes in the middle of a screen that never scrolls. */
  .home {
    --heading: var(--gold-text);
    display: grid;
    grid-template: calc(var(--cell) * 15.5) / 9.75fr 14.5fr 9.75fr;
    align-content: center;
    gap: var(--cell);
    width: calc(var(--cell) * 36);
    height: 100vh;
    margin-inline: auto;
  }
</style>
