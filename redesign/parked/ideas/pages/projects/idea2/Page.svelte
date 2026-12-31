<script lang="ts">
  import { prefersReducedMotion, Tween } from 'svelte/motion';
  import { PROJECTS } from '../../../lib/content';
  import type { Project } from '../../../lib/content';
  import Cover from '../../../lib/covers/Cover.svelte';
  import { arrive, easeMove, leave } from '../../../lib/turns';
  import Ways from '../Ways.svelte';
  import { BOOKS, COVER_WIDTH } from './books';

  const SHELF = PROJECTS.map((project) => ({ project, ...BOOKS[project.id] }));

  let open = $state.raw(PROJECTS[0]);

  // The free room on the shelf is split between the books. At rest the open one has it all.
  // All shares move together, so the shelf stays exactly full however fast people click.
  const room = new Tween(sharesFor(PROJECTS[0]), { easing: easeMove });

  function sharesFor(project: Project) {
    return PROJECTS.map((other) => Number(other === project));
  }

  function pull(project: Project) {
    open = project;
    room.set(sharesFor(project), { duration: prefersReducedMotion.current ? 0 : 560 });
  }
</script>

<div class="page">
  <ul>
    {#each SHELF as { project, ground, thick, tall }, index (project.id)}
      <li
        data-ground={ground}
        style:flex="{room.current[index]} 0 {thick}%"
        style:height="{tall}%"
        style:--thick="{thick}cqw"
        style:--cover={COVER_WIDTH}
      >
        <button class="spine" aria-pressed={project === open} onclick={() => pull(project)}>
          <span>{project.name}</span>
        </button>
        <a
          class="cover way"
          href={project.links[0].href}
          target="_blank"
          rel="noreferrer"
          aria-label="Open {project.name}"
          inert={project !== open}
        >
          <Cover id={project.id} wide />
        </a>
      </li>
    {/each}
  </ul>

  <div class="words" aria-live="polite">
    {#key open.id}
      <article in:arrive={{ wait: 160 }} out:leave>
        <header>
          <h1 class="display">{open.name}</h1>
          <p class="detail">{open.detail}</p>
        </header>
        <div class="facts">
          {#each open.facts as fact (fact)}
            <p>{fact}</p>
          {/each}
          <Ways project={open} />
        </div>
      </article>
    {/key}
  </div>
</div>

<style>
  .page {
    display: grid;
    grid-template-rows: minmax(0, 1fr) 112px;
    gap: var(--space-8);
    height: 100%;
    padding: var(--space-12);
  }

  /* Inside the shelf 100cqw is the width of the shelf. */
  ul {
    --gap: 6px;
    container-type: size;
    display: flex;
    align-items: end;
    gap: var(--gap);
  }

  li {
    position: relative;
    min-width: 0;
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-sm) var(--corner-sm) 0 0;
  }

  .spine {
    position: absolute;
    inset: 0 auto 0 0;
    display: flex;
    align-items: center;
    width: var(--thick);
    padding: var(--space-6) 0;
    writing-mode: vertical-rl;
    font-family: var(--display);
    font-size: clamp(18px, 4.6cqh, 24px);
    font-stretch: var(--display-stretch);
    font-weight: max(var(--card-weight), 480);
    letter-spacing: calc(var(--card-tracking) * 0.6);
    text-transform: var(--card-case);
    white-space: nowrap;
  }

  .spine,
  .cover {
    outline-offset: calc(var(--space-2) * -1);
  }

  .spine span {
    text-decoration: underline transparent var(--ring);
    text-underline-offset: 6px;
    transition: text-decoration-color var(--hover);
  }

  .spine:hover span {
    text-decoration-color: currentColor;
  }

  .cover {
    position: absolute;
    inset: 0 auto 0 var(--thick);
    width: var(--cover);
  }

  .words {
    position: relative;
  }

  article {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 400px minmax(0, 1fr);
    grid-template-rows: 100%;
    gap: var(--space-12);
  }

  h1 {
    font-size: calc(min(var(--size-title), var(--size-name)) * var(--display-scale));
    line-height: 1;
    white-space: nowrap;
  }

  .detail {
    margin-top: var(--space-3);
    color: var(--accent);
    font-size: var(--size-read);
  }

  article p {
    text-wrap: balance;
  }

  .facts {
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: space-between;
  }
</style>
