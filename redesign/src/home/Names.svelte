<script lang="ts">
  import type { Item } from '../lib/glance';
  import Rows from './Rows.svelte';

  // The gap is the space between two rows.
  let { title, items, chosen, gap }: { title: string; items: Item[]; chosen?: Item; gap: string } = $props();

  const rows = $derived(
    items.map((item) => {
      const isOpen = item === chosen;
      // A second click goes back to About Me.
      const href = isOpen ? '#home' : `#home/${item.id}`;
      return { href, name: item.name, text: item.about, isOpen };
    }),
  );
</script>

<section class="box" style:--row-gap={gap}>
  <div class="heading"><h2>{title}</h2></div>
  <Rows {rows} />
</section>

<style>
  section {
    padding: 1.75rem;
  }

  .heading {
    margin-bottom: 1.75rem;
  }

  h2 {
    font-size: var(--size-lead);
  }
</style>
