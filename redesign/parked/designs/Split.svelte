<script lang="ts">
  import { EMAIL, FOCUS, NAME, PLACE, PROJECTS } from '../lib/content';
  import type { ProjectId } from '../lib/content';
  import CoverStack from '../lib/covers/CoverStack.svelte';
  import Petals from '../lib/covers/Petals.svelte';
  import Links from '../lib/Links.svelte';
  import { PAGES } from '../lib/looks';
  import type { Page } from '../lib/looks';
  import NoteTitles from '../lib/NoteTitles.svelte';
  import ProjectNames from '../lib/ProjectNames.svelte';
  import { arrive, lay, leave } from '../lib/turns';

  let { page }: { page: Page } = $props();

  let picked = $state<ProjectId>('breader');
  const project = $derived(PROJECTS.find((item) => item.id === picked) ?? PROJECTS[0]);
</script>

<!-- Two halves: a white one that holds the words, a red one that holds the picture. -->
<div class="split" data-page={page}>
  <nav aria-label="Main">
    {#each PAGES as name (name)}
      <a href="#{name}" aria-current={page === name ? 'page' : undefined}>{name}</a>
    {/each}
  </nav>

  <h1 class="name display">{NAME.first}<br />{NAME.last}</h1>

  <div class="plate">
    {#if page === 'home'}
      <div class="picture" in:arrive out:leave><Petals /></div>
    {:else if page === 'projects'}
      <div class="picture" in:lay={{ wait: 260 }} out:lay><CoverStack {project} /></div>
    {:else if page === 'contact'}
      <div class="contact" in:arrive out:leave>
        <a class="email display" href="mailto:{EMAIL}">{EMAIL}</a>
        <Links />
      </div>
    {/if}
  </div>

  {#if page === 'home'}
    <p class="focus" in:arrive out:leave>{FOCUS}<br />{PLACE}</p>
  {:else if page === 'projects'}
    <div class="projects" in:arrive out:leave>
      <ProjectNames bind:picked />
      <p>{project.detail}</p>
    </div>
  {:else if page === 'scratchpad'}
    <div class="notes" in:arrive out:leave><NoteTitles /></div>
  {/if}
</div>

<style>
  .split {
    --edge: var(--space-3);
    --pad: var(--space-12);
    position: absolute;
    inset: 0;
    background: var(--white);
    color: var(--ink);
  }

  .plate {
    position: absolute;
    top: var(--edge);
    right: var(--edge);
    bottom: var(--edge);
    left: 50cqw;
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-lg);
    background: var(--red);
    color: var(--white);
    transition: left var(--move) var(--ease-move);
  }

  [data-page='projects'] .plate {
    left: 42cqw;
  }

  [data-page='scratchpad'] .plate {
    left: 84cqw;
  }

  [data-page='contact'] .plate {
    left: 20cqw;
  }

  nav {
    position: absolute;
    top: calc(var(--pad) - var(--space-1));
    left: var(--pad);
    display: grid;
    justify-items: start;
  }

  nav a {
    padding: var(--space-1) 0;
    transition: color var(--hover);
  }

  nav a:hover,
  nav a[aria-current] {
    color: var(--red-text);
  }

  /* One name for every page: it shrinks into the corner instead of being replaced. */
  .name {
    --size: min(9.6cqw, 21cqh);
    position: absolute;
    bottom: var(--pad);
    left: var(--pad);
    font-size: calc(var(--size) * var(--display-scale));
    line-height: 0.92;
    text-box: trim-both cap alphabetic;
    transform-origin: 0 100%;
    transition: transform var(--move) var(--ease-move);
  }

  .split:not([data-page='home']) .name {
    transform: scale(0.17);
  }

  .focus {
    position: absolute;
    top: var(--pad);
    left: 25cqw;
    width: 15em;
    text-box: trim-both cap alphabetic;
  }

  .picture {
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  .projects,
  .notes {
    position: absolute;
    top: var(--pad);
    bottom: var(--pad);
    left: 20cqw;
  }

  .projects {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 20cqw;
  }

  .notes {
    width: 61cqw;
  }

  .contact {
    position: absolute;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: calc(80cqw - var(--edge));
    height: calc(100cqh - var(--edge) * 2);
    padding: var(--pad);
    --link-hover: var(--ink);
  }

  .email {
    order: 2;
    font-size: calc(min(5.6cqw, 12cqh) * var(--display-scale));
    line-height: 1.1;
    transition: color var(--hover);
  }

  .email:hover {
    color: var(--ink);
  }
</style>
