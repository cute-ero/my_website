<script lang="ts">
  import { pick } from '../lib/place';
  import type { Place } from '../lib/place';
  import { arrive, leave } from '../lib/turns';
  import { PROJECTS } from './projects';
  import Stage from './Stage.svelte';

  let { place }: { place?: Place } = $props();

  const open = $derived(pick(PROJECTS, place?.item));
  const view = $derived(pick(open.views, place?.view));
</script>

<!-- The empty column at the right is where the shelf lands. -->
<div class="page">
  <!-- The name hangs from the top and the rest stands on the bottom, so a longer project
       never pushes a shorter one around. -->
  <div class="words" aria-live="polite">
    {#key open}
      <header in:arrive={{ wait: 160 }} out:leave>
        <h1 class="display">{open.name}</h1>
        <p class="detail">{open.detail}</p>
      </header>
    {/key}
    {#key view}
      <div class="rest" in:arrive={{ wait: 160 }} out:leave>
        {#each view.facts as fact (fact)}
          <p>{fact}</p>
        {/each}
        <p class="stack">{open.stack.join(', ')}</p>
        <p class="ways">
          {#each open.links as link (link.name)}
            <a href={link.href} target="_blank" rel="noreferrer">{link.name}</a>
          {/each}
        </p>
      </div>
    {/key}
  </div>

  <div class="middle">
    <Stage project={open} {view} />
    <div class="tabs">
      {#key open}
        <ul in:arrive={{ wait: 160 }} out:leave>
          {#each open.views as tab (tab.id)}
            <li><a href="#projects/{open.id}/{tab.id}" aria-current={tab === view}>{tab.name}</a></li>
          {/each}
        </ul>
      {/key}
    </div>
  </div>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr) 92px;
    gap: clamp(32px, 4cqw, 64px);
    height: 100%;
    padding: var(--pad);
  }

  .words {
    position: relative;
  }

  header,
  .rest {
    position: absolute;
    right: 0;
    left: 0;
  }

  header {
    top: 0;
  }

  h1 {
    font-size: calc(var(--size-name) * var(--display-scale));
    line-height: 1;
    text-box: trim-start cap alphabetic;
  }

  .detail {
    margin-top: var(--space-4);
    color: var(--accent);
    font-size: var(--size-read);
    text-wrap: balance;
  }

  .rest {
    bottom: 0;
    display: grid;
    gap: var(--space-3);
    text-wrap: pretty;
  }

  .stack {
    color: var(--quiet);
  }

  .ways {
    display: flex;
    gap: var(--space-6);
    margin-top: var(--space-4);
  }

  .ways a {
    border-bottom: var(--ring) solid var(--words);
    transition: border-color var(--hover), color var(--hover);
  }

  /* Pointing at the picture lights up where it leads. */
  .ways a:hover,
  .page:has(:global(.open:hover)) .ways a:first-child {
    border-color: var(--accent);
    color: var(--accent);
  }

  .middle {
    display: grid;
    grid-template-rows: minmax(0, 1fr) 28px;
    gap: var(--space-6);
  }

  .tabs {
    position: relative;
  }

  .tabs ul {
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: center;
    gap: clamp(20px, 2.2cqw, 32px);
    white-space: nowrap;
  }

  .tabs a {
    display: block;
    border-bottom: var(--ring) solid transparent;
    color: var(--quiet);
    transition: border-color var(--hover), color var(--hover);
  }

  .tabs a:hover {
    color: var(--words);
  }

  .tabs a[aria-current='true'] {
    border-color: var(--accent);
    color: var(--words);
  }
</style>
