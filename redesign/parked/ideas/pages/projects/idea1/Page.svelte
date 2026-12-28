<script lang="ts">
  import { PROJECTS } from '../../../lib/content';
  import type { Project } from '../../../lib/content';
  import Cover from '../../../lib/covers/Cover.svelte';
  import { opensLink } from '../press';
  import Words from '../Words.svelte';
  import { SLOTS, TALL, WIDE } from './spiral';

  let open = $state.raw(PROJECTS[0]);

  function press(event: MouseEvent, project: Project) {
    if (opensLink(event, project === open)) return;
    open = project;
  }

  // Every project has its own place, so people learn where things are. Only the open one
  // leaves: it trades places with the first project, which lives in the biggest square.
  function slotOf(project: Project) {
    if (project === open) return 0;
    if (project === PROJECTS[0]) return PROJECTS.indexOf(open);
    return PROJECTS.indexOf(project);
  }

  function place(project: Project) {
    const slot = slotOf(project);
    const { x, y, side } = SLOTS[slot];
    // On the way, smaller tiles pass over bigger ones and the pressed one over all of them.
    const layer = slot === 0 ? SLOTS.length : slot;
    const left = (x / WIDE) * 100;
    const top = (y / TALL) * 100;
    const width = (side / WIDE) * 100;
    const height = (side / TALL) * 100;
    return `left: ${left}%; top: ${top}%; width: ${width}%; height: ${height}%; --side: ${side}; z-index: ${layer}`;
  }
</script>

<div class="page">
  <div class="spiral">
    {#each PROJECTS as project (project.id)}
      <a
        class={['tile', { way: project === open }]}
        style={place(project)}
        href={project.links[0].href}
        target="_blank"
        rel="noreferrer"
        aria-label={project.name}
        aria-current={project === open}
        onclick={(event) => press(event, project)}
      >
        <span><Cover id={project.id} /></span>
      </a>
    {/each}
  </div>
  <Words project={open} />
</div>

<style>
  .page {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--space-16);
    height: 100%;
    padding: var(--space-12);
  }

  /* Half of every gap belongs to the tile, and that is where its focus ring sits. At the outer
     edge that half is too much, so the block is that much bigger and lines up with the words. */
  .spiral {
    --half-gap: 3px;
    position: relative;
    height: calc(100% + 2 * var(--half-gap));
    margin: calc(var(--half-gap) * -1);
    aspect-ratio: 16 / 10;
  }

  .tile {
    --corner: calc(var(--corner-sm) + (var(--corner-md) - var(--corner-sm)) * var(--side) / 10);
    position: absolute;
    padding: var(--half-gap);
    border-radius: calc(var(--corner) + var(--half-gap));
    outline-offset: calc(var(--ring) * -1);
    transition-property: left, top, width, height;
    transition-duration: 560ms;
    transition-timing-function: var(--ease-move);
  }

  span {
    display: block;
    height: 100%;
    overflow: hidden;
    border-radius: var(--corner);
    transition: border-radius 560ms var(--ease-move);
  }
</style>
