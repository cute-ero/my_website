<script lang="ts">
  import { fade } from 'svelte/transition';
  import type { Item } from '../lib/glance';
  import Go from '../site/Go.svelte';
  import { fadeAfter } from './fadeAfter';

  // The buttons of a project.
  let { item }: { item?: Item } = $props();
</script>

{#if item?.github}<span transition:fade={fadeAfter(300)}><Go href={item.github} name="GitHub" /></span>{/if}
{#if item?.live}<span transition:fade={fadeAfter(300)}><Go href={item.live} name="Live" /></span>{/if}
