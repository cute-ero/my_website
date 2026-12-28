<script lang="ts">
  import type { Project } from '../content';
  import { lay, stay } from '../turns';
  import Cover from './Cover.svelte';

  let { project }: { project: Project } = $props();
</script>

<a class="stack" href={project.links[0].href} target="_blank" rel="noreferrer" aria-label="Open {project.name}">
  {#key project.id}
    <span in:lay out:stay><Cover id={project.id} /></span>
  {/key}
</a>

<style>
  .stack,
  span {
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  .stack {
    overflow: hidden;
  }

  .stack:focus-visible {
    outline-color: var(--white);
    outline-offset: calc(var(--space-3) * -1);
  }
</style>
