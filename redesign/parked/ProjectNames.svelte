<script lang="ts">
  import { PROJECTS } from './content';
  import type { ProjectId } from './content';

  let { picked = $bindable() }: { picked: ProjectId } = $props();
</script>

<ul aria-label="Projects">
  {#each PROJECTS as project (project.id)}
    <li>
      <button class="display" aria-pressed={picked === project.id} onclick={() => (picked = project.id)}>
        {project.name}
      </button>
    </li>
  {/each}
</ul>

<style>
  ul {
    max-height: 100%;
    overflow-y: auto;
    scrollbar-width: none;
  }

  button {
    width: 100%;
    padding: 0.14em 0;
    overflow: hidden;
    font-size: calc(var(--size-row) * var(--display-scale));
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: color var(--hover);
  }

  button:focus-visible {
    outline-offset: calc(var(--ring) * -1);
  }

  button:hover,
  button[aria-pressed='true'] {
    color: var(--red-text);
  }
</style>
