<script lang="ts">
  import type { Row } from '../lib/glance';
  import Rows from './Rows.svelte';
  import ScrollList from './ScrollList.svelte';

  // The gap is the space between two rows, and the ground a color like 'on-gold'.
  let { title, rows, gap, ground }: { title: string; rows: Row[]; gap: string; ground?: string } = $props();
</script>

<section class={['box', ground]} style:--row-gap={gap}>
  <div class="heading"><h2>{title}</h2></div>
  <ScrollList><Rows {rows} /></ScrollList>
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
