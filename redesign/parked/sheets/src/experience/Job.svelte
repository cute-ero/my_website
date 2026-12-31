<script lang="ts">
  import { JOBS, SCHOOL } from '../lib/content';
  import { pick } from '../lib/place';
  import { arrive, leave } from '../lib/turns';

  let { open }: { open?: string } = $props();

  const job = $derived(pick([...JOBS, SCHOOL], open));

  // A page of this site opens here, any other site in a new tab.
  function tabFor(href: string) {
    if (href.startsWith('#')) return undefined;
    return '_blank';
  }
</script>

{#key job}
  <article in:arrive={{ wait: 160 }} out:leave>
    <header>
      <h1 class="display">{job.company}</h1>
      <p class="role">{job.role}</p>
      <p class="period">{job.period}</p>
    </header>
    <aside>
      <strong class="display">{job.number}</strong>
      <p>{job.meaning}</p>
    </aside>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="facts" role="region" aria-label={job.company} tabindex="0">
      <p class="headline">{job.headline}</p>
      {#each job.facts as fact (fact)}
        <p>{fact}</p>
      {/each}
      {#if job.link}
        <a href={job.link.href} target={tabFor(job.link.href)} rel="noreferrer">{job.link.name}</a>
      {/if}
    </div>
  </article>
{/key}

<style>
  article {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-columns: 184px minmax(0, 1fr);
    column-gap: var(--space-8);
    padding: var(--pad) 0 0 var(--pad);
  }

  header {
    grid-column: 1 / -1;
    padding: 0 var(--pad) var(--space-8) 0;
  }

  h1 {
    margin-bottom: var(--space-4);
    font-size: calc(40px * var(--display-scale));
    line-height: 1.1;
    text-box: trim-start cap alphabetic;
  }

  .role {
    color: var(--accent);
    font-size: var(--size-read);
  }

  .period,
  aside p {
    color: var(--quiet);
  }

  aside {
    align-self: end;
    padding-bottom: var(--pad);
  }

  strong {
    display: block;
    margin-bottom: var(--space-3);
    font-size: calc(60px * var(--display-scale));
    line-height: 1;
    white-space: nowrap;
  }

  .facts {
    display: grid;
    align-content: start;
    justify-items: start;
    gap: var(--space-4);
    max-width: calc(64ch + var(--pad));
    padding: 0 var(--pad) var(--pad) 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    text-wrap: pretty;
    line-height: 1.55;
    scrollbar-color: var(--quiet) transparent;
    scrollbar-width: thin;
  }

  .headline {
    font-size: var(--size-read);
  }

  a {
    border-bottom: var(--ring) solid var(--words);
    transition: border-color var(--hover), color var(--hover);
  }

  a:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
