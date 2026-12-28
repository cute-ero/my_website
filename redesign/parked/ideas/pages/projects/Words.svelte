<script lang="ts">
  import type { Project } from '../../lib/content';
  import { arrive, leave } from '../../lib/turns';
  import Ways from './Ways.svelte';

  let { project }: { project: Project } = $props();
</script>

<!-- Fills whatever box it is given. The name hangs from the top and the rest stands on the
     bottom, so a longer project never pushes a shorter one around. -->
<div class="words" aria-live="polite">
  {#key project.id}
    <article in:arrive={{ wait: 160 }} out:leave>
      <header>
        <h1 class="display">{project.name}</h1>
        <p class="detail">{project.detail}</p>
      </header>
      <div class="rest">
        {#each project.facts as fact (fact)}
          <p>{fact}</p>
        {/each}
        <p class="stack">{project.stack.join(', ')}</p>
        <div class="ways"><Ways {project} /></div>
      </div>
    </article>
  {/key}
</div>

<style>
  .words {
    position: relative;
    height: 100%;
  }

  article {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  h1 {
    font-size: calc(min(var(--size-title), var(--size-name)) * var(--display-scale));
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
    display: grid;
    gap: var(--space-3);
    text-wrap: balance;
  }

  .stack {
    color: var(--quiet);
  }

  .ways {
    margin-top: var(--space-4);
  }
</style>
