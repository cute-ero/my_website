<script lang="ts">
  import type { Page } from '../lib/place';
  import { pick } from '../lib/place';
  import Figure from './Figure.svelte';
  import { PROJECTS } from './projects';

  let { page, open, lit }: { page: Page; open?: string; lit?: string[] } = $props();

  const current = $derived(pick(PROJECTS, open));

  function isOpen(id: string) {
    return page === 'projects' && id === current.id;
  }
</script>

<!-- The five projects. A row on the home page, and the same five fly into a column at the
     right of the projects page. -->
<ul class={page}>
  {#each PROJECTS as project, index (project.id)}
    <li style:--index={index} class={{ dim: lit && !lit.includes(project.id) }}>
      <a href="#projects/{project.id}" aria-label={project.name} aria-current={isOpen(project.id)}>
        <Figure lays={project.views[0].scene.lays} />
        <span class="caption"><strong>{project.name}</strong><span>{project.status}</span></span>
      </a>
    </li>
  {/each}
</ul>

<style>
  ul {
    --between: 20px;
    --figure: calc((var(--wide) - var(--side) - var(--gap) - 2 * var(--pad) - 4 * var(--between)) / 5);
    color: var(--ink);
    transition: opacity 340ms 420ms;
  }

  li {
    position: absolute;
    top: calc(var(--top) + var(--row));
    left: calc(var(--left) + var(--pad) + var(--index) * (var(--figure) + var(--between)));
    width: var(--figure);
    transition:
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      width var(--move) var(--ease-move),
      opacity var(--hover);
  }

  .dim {
    opacity: 0.16;
  }

  .projects {
    --small: 92px;
    --step: calc(var(--small) * 0.75 + clamp(16px, 4cqh, 40px));
  }

  .projects li {
    top: calc(var(--top) + var(--tall-away) / 2 + (var(--index) - 2) * var(--step) - var(--small) * 0.375);
    left: calc(var(--left) + var(--wide) - var(--pad) - var(--small));
    width: var(--small);
  }

  /* The other pages have no shelf. */
  .experience,
  .scratchpad {
    visibility: hidden;
    opacity: 0;
    transition:
      opacity var(--hover),
      visibility 0s var(--hover);
  }

  a {
    position: relative;
    display: block;
    border-radius: var(--corner-sm);
  }

  .caption {
    position: absolute;
    top: calc(100% + var(--space-3));
    left: 0;
    display: grid;
    white-space: nowrap;
    transition: opacity 340ms 420ms;
  }

  .caption span {
    color: #62626c;
    font-size: var(--size-small);
  }

  strong {
    border-bottom: var(--ring) solid transparent;
    font-weight: inherit;
    justify-self: start;
    transition: border-color var(--hover);
  }

  a:hover strong {
    border-color: var(--red-text);
  }

  .projects .caption {
    opacity: 0;
    transition: opacity var(--hover);
    pointer-events: none;
  }

  .projects a:hover {
    background: #f1f1f3;
    box-shadow: 0 0 0 var(--space-2) #f1f1f3;
  }

  /* The pieces of the open one are out on the table, so its place here is empty. */
  a[aria-current='true'] :global(.piece) {
    background: #dcdce0;
  }
</style>
