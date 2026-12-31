<script lang="ts">
  import { JOBS, MONTHS_SHOWN } from '../lib/content';
  import type { Span } from '../lib/content';
  import { arrive, leave } from '../lib/turns';

  let { open, spread, lit }: { open?: string; spread: boolean; lit?: string[] } = $props();

  const current = $derived(open ?? JOBS[0].id);

  function bar({ from, to }: Span) {
    const end = to === undefined ? MONTHS_SHOWN : to + 1;
    return `left: ${(from / MONTHS_SHOWN) * 100}%; right: ${(1 - end / MONTHS_SHOWN) * 100}%`;
  }
</script>

<!-- Every job on one line of time, from January 2025 to December 2026. -->
<div class={['jobs', { spread }]}>
  <ol>
    {#each JOBS as job (job.id)}
      <li class={{ dim: lit && !lit.includes(job.id) }}>
        <a href="#experience/{job.id}" aria-current={spread && job.id === current}>
          <span class="company">{job.company}</span>
          {#if spread}<span class="role" in:arrive out:leave>{job.role}</span>{/if}
          <span class="line"><span class="bar" style={bar(job)}></span></span>
        </a>
      </li>
    {/each}
  </ol>
  <p class="years"><span>2025</span><span>2026</span></p>
</div>

<style>
  .jobs {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    height: 100%;
    padding: 88px var(--space-8) var(--space-6);
    white-space: nowrap;
    transition: padding var(--move) var(--ease-move);
  }

  .spread {
    padding: var(--space-6) var(--space-8);
  }

  ol {
    display: grid;
    grid-auto-rows: minmax(0, 1fr);
    list-style: none;
  }

  li {
    transition: opacity var(--hover);
  }

  .dim {
    opacity: 0.4;
  }

  a {
    display: grid;
    align-content: center;
    height: 100%;
  }

  .role {
    font-size: var(--size-small);
  }

  .line {
    position: relative;
    height: 10px;
    margin-top: var(--space-2);
  }

  .line::before {
    position: absolute;
    top: 4px;
    right: 0;
    left: 0;
    height: 2px;
    background: var(--soft);
    content: '';
  }

  .bar {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 5px;
    corner-shape: round;
    background: var(--white);
    transition: background-color var(--hover);
  }

  /* On the experience page the open job is white and the others wait in deep red. */
  .spread a[aria-current='false'] .bar {
    background: var(--soft);
  }

  a:hover .company {
    text-decoration: underline;
    text-decoration-thickness: var(--ring);
    text-underline-offset: 0.25em;
  }

  .years {
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-size: var(--size-small);
  }
</style>
