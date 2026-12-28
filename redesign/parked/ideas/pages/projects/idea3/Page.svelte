<script lang="ts">
  import { PROJECTS } from '../../../lib/content';
  import type { Project } from '../../../lib/content';
  import { opensLink } from '../press';
  import Words from '../Words.svelte';
  import Figure from './Figure.svelte';

  let open = $state.raw(PROJECTS[0]);

  function press(event: MouseEvent, project: Project) {
    if (opensLink(event, project === open)) return;
    open = project;
  }
</script>

<div class="page">
  <Words project={open} />
  <a class="picture way" href={open.links[0].href} target="_blank" rel="noreferrer" aria-label="Open {open.name}">
    <Figure id={open.id} />
  </a>
  <ul>
    {#each PROJECTS as project (project.id)}
      <li>
        <a
          href={project.links[0].href}
          target="_blank"
          rel="noreferrer"
          class={{ way: project === open }}
          aria-label={project.name}
          aria-current={project === open}
          onclick={(event) => press(event, project)}
        >
          <Figure id={project.id} />
        </a>
      </li>
    {/each}
  </ul>
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: 300px minmax(0, 1fr) 90px;
    grid-template-rows: minmax(0, 1fr);
    gap: var(--space-16);
    height: 100%;
    padding: var(--space-12);
  }

  .picture {
    outline-offset: var(--space-4);
    place-self: center;
    width: 90%;
  }

  ul {
    display: grid;
    grid-template-rows: repeat(8, minmax(0, 1fr));
    gap: 2.4cqh;
    justify-items: center;
  }

  li {
    aspect-ratio: 4 / 3;
  }

  li a {
    display: block;
    padding: var(--space-1);
    border-radius: var(--corner-sm);
    transition: background-color var(--hover);
  }

  li a:hover {
    background: var(--soft);
  }

  /* The pieces of the open one are out on the table, so its place here is empty. */
  li a[aria-current='true'] :global(.piece) {
    background: color-mix(in srgb, var(--words) 14%, var(--ground));
  }
</style>
