<script lang="ts">
  import type { Note } from '../../lib/notes';
  import Heading from './Heading.svelte';
  import Reader from './Reader.svelte';

  // `low` puts the title at the bottom. `reader` lets a page move the focus into the text.
  let { note, low = false, reader = $bindable() }: { note: Note; low?: boolean; reader?: HTMLElement } = $props();
</script>

<!-- An open note: the title left, the text right. It fills its parent. -->
<div class={['view', { low }]}>
  <div><Heading {note} /></div>
  <Reader {note} bind:node={reader} />
</div>

<style>
  /* On a wide screen the text stays near the middle instead of running off to the far side. */
  .view {
    display: grid;
    grid-template-columns: minmax(0, 42%) minmax(min-content, 1fr);
    gap: var(--space-6);
    height: 100%;
    padding-left: var(--space-12);
  }

  .view > div {
    padding: var(--space-12) 0;
  }

  .low > div {
    align-self: end;
  }
</style>
