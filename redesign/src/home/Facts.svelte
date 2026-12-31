<script lang="ts">
  import { partsOf } from '../lib/keyWords';

  // A heading, maybe a line under it, and points with their key words in full ink.
  let { name, period, points, isTitle = false }: { name: string; period?: string; points: string[]; isTitle?: boolean } = $props();
</script>

<header>
  <div class="heading"><h1 class={{ title: isTitle }}>{name}</h1></div>
  {#if period}<p>{period}</p>{/if}
</header>

<ul>
  {#each points as point (point)}
    <li>
      {#each partsOf(point) as { text, isKey }}{#if isKey}<strong>{text}</strong>{:else}{text}{/if}{/each}
    </li>
  {/each}
</ul>

<style>
  header {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  h1 {
    color: var(--heading, var(--ink));
    font-size: var(--size-lead);
  }

  p {
    margin-top: 0.25rem;
  }

  ul {
    display: grid;
    gap: 0.875rem;
    margin-top: 1.75rem;
    color: var(--quiet);
    line-height: 1.45;
    text-wrap: balance;
  }

  strong {
    color: var(--ink);
    font-weight: 600;
  }
</style>
