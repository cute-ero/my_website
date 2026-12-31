<script lang="ts">
  import type { Project } from '../../lib/content';

  let { project }: { project: Project } = $props();
</script>

<p>
  {#each project.links as link (link.name)}
    <a href={link.href} target="_blank" rel="noreferrer">{link.name}</a>
  {/each}
</p>

<style>
  p {
    display: flex;
    align-items: start;
    gap: var(--space-6);
  }

  a {
    border-bottom: var(--ring) solid var(--words);
    transition: border-color var(--hover), color var(--hover);
  }

  /* Pointing at the open picture lights up where it leads. */
  a:hover,
  :global(.page:has(.way:hover)) a:first-child {
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
