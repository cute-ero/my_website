<script lang="ts">
  import type { Row } from '../lib/glance';
  import Rows from './Rows.svelte';
  import ScrollList from './ScrollList.svelte';

  // A box with a list in it. The gap is the space between two rows, and the ground a color like 'on-gold'.
  let { title, rows, gap, ground }: { title: string; rows: Row[]; gap: string; ground?: string } = $props();
</script>

<section class={['box', ground]}>
  <div class="heading"><h2>{title}</h2></div>
  <div style:--row-gap={gap}>
    <ScrollList><Rows {rows} /></ScrollList>
  </div>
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
