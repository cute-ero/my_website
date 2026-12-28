<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { fade } from 'svelte/transition';
  import { ABOUT_ME, QUICK_LINKS, type Item } from '../lib/glance';
  import { partsOf } from '../lib/keyWords';
  import DotsBox from '../site/DotsBox.svelte';
  import Go from '../site/Go.svelte';
  import Rows from '../site/Rows.svelte';
  import Links from './Links.svelte';

  // The job or project that was clicked, or nothing: then it is about me.
  let { item }: { item?: Item } = $props();

  // GitHub and Live come and go while the words are dots.
  const buttons = $derived(prefersReducedMotion.current ? { duration: 0 } : { delay: 300, duration: 130 });
</script>

<DotsBox shown={item}>
  <header>
    <div class="heading">
      <h1 class={{ title: item?.id === 'breader' }}>{item?.name ?? 'About Me'}</h1>
    </div>
    {#if item?.period}<p>{item.period}</p>{/if}
  </header>

  <ul class="points">
    {#each item?.points ?? ABOUT_ME as point (point)}
      <li>
        {#each partsOf(point) as { text, isKey }}{#if isKey}<strong>{text}</strong>{:else}{text}{/if}{/each}
      </li>
    {/each}
  </ul>

  {#if !item}
    <div class="heading quick"><h2>Quick Links</h2></div>
    <Rows rows={QUICK_LINKS} />
  {/if}

  {#snippet footer()}
    <footer>
      {#if item?.github}<span transition:fade={buttons}><Go href={item.github} name="GitHub" /></span>{/if}
      {#if item?.live}<span transition:fade={buttons}><Go href={item.live} name="Live" /></span>{/if}
      <Links />
    </footer>
  {/snippet}
</DotsBox>

<style>
  header {
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  h1,
  h2 {
    color: var(--heading, var(--ink));
    font-size: var(--size-lead);
  }

  header p {
    margin-top: 0.25rem;
  }

  /* More room between two sections than inside one. */
  .quick {
    margin-block: 3rem 1.75rem;
  }

  .quick + :global(ul) {
    --row-gap: 2rem;
  }

  .points {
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

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 2.75rem;
  }
</style>
