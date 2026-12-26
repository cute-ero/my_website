<script lang="ts">
  import { partsOf } from '../../lib/keyWords';

  let { text }: { text: string } = $props();
</script>

<p>
  {#each partsOf(text) as part, i (i)}{#if part.isKey}<strong>{part.text}</strong>{:else}{part.text}{/if}{/each}
</p>

<style>
  p {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.55;
  }

  strong {
    color: var(--ink);
    font-weight: 500;
  }
</style>
