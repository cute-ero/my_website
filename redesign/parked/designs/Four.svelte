<script lang="ts">
  import { EMAIL, FOCUS, NAME, NOTES, PLACE, PROJECTS } from '../lib/content';
  import type { ProjectId } from '../lib/content';
  import CoverStack from '../lib/covers/CoverStack.svelte';
  import Links from '../lib/Links.svelte';
  import { PAGES } from '../lib/looks';
  import type { Page } from '../lib/looks';
  import NoteTitles from '../lib/NoteTitles.svelte';
  import ProjectNames from '../lib/ProjectNames.svelte';
  import { arrive, leave } from '../lib/turns';

  let { page }: { page: Page } = $props();

  let picked = $state<ProjectId>('breader');
  const project = $derived(PROJECTS.find((item) => item.id === picked) ?? PROJECTS[0]);

  // Off home, the three tiles that are not open wait in a column, always in the same order.
  function slotOf(name: Page) {
    return PAGES.filter((other) => other !== page).indexOf(name);
  }
</script>

<!-- Four tiles that are also the nav: the clicked one opens, the rest line up beside it. -->
<div class="four" data-page={page}>
  <nav aria-label="Main">
    {#each PAGES as name (name)}
      <section class={['tile', name, { open: page === name }]} style:--slot={slotOf(name)}>
        <a class="label" href="#{name}" aria-current={page === name ? 'page' : undefined}>
          {name}
        </a>

        {#if name === 'projects'}
          <div class="picture"><CoverStack {project} /></div>
        {/if}

        {#if name === 'home' && page === 'home'}
          <div class="inside hero" in:arrive out:leave>
            <h1 class="display">{NAME.first}<br />{NAME.last}</h1>
            <p>{FOCUS}<br />{PLACE}</p>
          </div>
        {:else if name === 'projects' && page === 'projects'}
          <div class="inside wide" in:arrive out:leave>
            <div class="names">
              <ProjectNames bind:picked />
              <p>{project.detail}</p>
            </div>
          </div>
        {:else if name === 'scratchpad' && page === 'scratchpad'}
          <div class="inside wide notes" in:arrive out:leave><NoteTitles /></div>
        {:else if name === 'scratchpad' && page === 'home'}
          <p class="teaser display" in:arrive out:leave>{NOTES[0].name}</p>
        {:else if name === 'contact' && page === 'home'}
          <p class="teaser display" in:arrive out:leave>{EMAIL}</p>
        {:else if name === 'contact' && page === 'contact'}
          <div class="inside wide write" in:arrive out:leave>
            <Links />
            <a class="email display" href="mailto:{EMAIL}">{EMAIL}</a>
          </div>
        {/if}
      </section>
    {/each}
  </nav>
</div>

<style>
  .four {
    --gap: var(--space-3);
    --pad: var(--space-8);
    --rail: 15cqw;
    --slot-height: calc((100cqh - var(--gap) * 4) / 3);
    --across: 60cqw;
    --down: 62cqh;
    position: absolute;
    inset: 0;
    background: var(--white);
  }

  .tile {
    position: absolute;
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-lg);
    transition:
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      width var(--move) var(--ease-move),
      height var(--move) var(--ease-move);
  }

  .tile {
    top: calc(var(--gap) + var(--slot) * (var(--slot-height) + var(--gap)));
    left: var(--gap);
    width: var(--rail);
    height: var(--slot-height);
  }

  .tile.open {
    z-index: 1;
    top: var(--gap);
    left: calc(var(--rail) + var(--gap) * 2);
    width: calc(100cqw - var(--rail) - var(--gap) * 3);
    height: calc(100cqh - var(--gap) * 2);
  }

  [data-page='home'] .home {
    top: var(--gap);
    left: var(--gap);
    width: calc(var(--across) - var(--gap));
    height: calc(var(--down) - var(--gap));
  }

  [data-page='home'] .projects {
    top: var(--gap);
    left: calc(var(--across) + var(--gap));
    width: calc(100cqw - var(--across) - var(--gap) * 2);
    height: calc(var(--down) - var(--gap));
  }

  [data-page='home'] .scratchpad {
    top: calc(var(--down) + var(--gap));
    left: var(--gap);
    width: calc(var(--across) - var(--gap));
    height: calc(100cqh - var(--down) - var(--gap) * 2);
  }

  [data-page='home'] .contact {
    top: calc(var(--down) + var(--gap));
    left: calc(var(--across) + var(--gap));
    width: calc(100cqw - var(--across) - var(--gap) * 2);
    height: calc(100cqh - var(--down) - var(--gap) * 2);
  }

  .home {
    background: var(--red);
    color: var(--white);
  }

  .projects {
    background: var(--ink);
    color: var(--white);
  }

  .scratchpad {
    background: var(--gold);
    color: var(--ink);
    --note-hover: var(--red-deep);
  }

  .contact {
    background: var(--red-deep);
    color: var(--white);
    --link-hover: var(--gold);
  }

  /* The label covers its whole tile until the tile is open. */
  .label {
    position: absolute;
    top: var(--pad);
    left: var(--pad);
    line-height: 1;
    text-decoration: underline transparent;
    text-decoration-thickness: var(--ring);
    text-underline-offset: 6px;
    transition: text-decoration-color var(--hover);
  }

  .label::after {
    content: '';
    position: absolute;
    inset: calc(var(--pad) * -1) -100cqw -100cqh calc(var(--pad) * -1);
  }

  .open .label::after {
    content: none;
  }

  .tile:not(.open) .label:hover {
    text-decoration-color: currentColor;
  }

  .inside {
    position: absolute;
    top: 0;
    left: 0;
    padding: var(--pad);
    pointer-events: none;
  }

  .inside :global(a),
  .inside :global(button) {
    pointer-events: auto;
  }

  .hero {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    width: calc(var(--across) - var(--gap));
    height: calc(var(--down) - var(--gap));
  }

  .hero h1 {
    font-size: calc(min(9cqw, 17cqh) * var(--display-scale));
    line-height: 0.94;
    text-box: trim-both cap alphabetic;
  }

  .hero p {
    width: max-content;
    max-width: 17em;
    text-wrap: balance;
    text-box: trim-both cap alphabetic;
  }

  .wide {
    width: calc(100cqw - var(--rail) - var(--gap) * 3);
    height: calc(100cqh - var(--gap) * 2);
    padding-top: calc(var(--pad) * 3);
  }

  .names {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 28cqw;
    height: 100%;
    --red-text: var(--gold);
  }

  /* The picture is never swapped out: it travels from the small tile to the open one. */
  .picture {
    position: absolute;
    top: calc(var(--pad) * 2 + var(--space-4));
    left: var(--space-3);
    width: calc(100% - var(--space-3) * 2);
    height: calc(100% - var(--pad) * 2 - var(--space-4) - var(--space-3));
    border-radius: calc(var(--corner-lg) - var(--space-3));
    transition:
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      width var(--move) var(--ease-move),
      height var(--move) var(--ease-move);
  }

  .open .picture {
    top: var(--space-3);
    left: 40%;
    width: calc(60% - var(--space-3));
    height: calc(100% - var(--space-3) * 2);
  }

  .tile:not(.open) .picture {
    pointer-events: none;
  }

  .teaser {
    position: absolute;
    bottom: var(--pad);
    left: var(--pad);
    font-size: calc(var(--size-title) * var(--display-scale));
    line-height: 1.1;
    right: var(--pad);
    pointer-events: none;
    text-box: trim-both cap alphabetic;
    text-wrap: balance;
  }

  .write {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .email {
    font-size: calc(min(5.4cqw, 12cqh) * var(--display-scale));
    line-height: 1.1;
    transition: color var(--hover);
  }

  .email:hover {
    color: var(--gold);
  }
</style>
