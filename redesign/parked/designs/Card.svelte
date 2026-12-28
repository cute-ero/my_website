<script lang="ts">
  import { EMAIL, NAME, PLACE, PROJECTS, ROLE } from '../lib/content';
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
</script>

<!-- A title card on a bare field. The card changes shape, the field changes color. -->
<div class="field" data-page={page}>
  <div class="card">
    {#if page === 'home'}
      <div class="inside title" in:arrive out:leave>
        <h1>{NAME.first} {NAME.last}</h1>
        <p class="role">{ROLE}</p>
        <p>{PLACE}</p>
      </div>
    {:else if page === 'projects'}
      <div class="inside work" in:arrive out:leave>
        <div class="names">
          <ProjectNames bind:picked />
          <p>{project.detail}</p>
        </div>
        <div class="picture"><CoverStack {project} /></div>
      </div>
    {:else if page === 'scratchpad'}
      <div class="inside notes" in:arrive out:leave><NoteTitles /></div>
    {:else}
      <div class="inside write" in:arrive out:leave>
        <a class="email" href="mailto:{EMAIL}">{EMAIL}</a>
        <Links />
      </div>
    {/if}
  </div>

  <nav aria-label="Main">
    {#each PAGES as name (name)}
      <a href="#{name}" aria-current={page === name ? 'page' : undefined}>{name}</a>
    {/each}
  </nav>
</div>

<style>
  .field {
    --pad: var(--space-10);
    --nav: 104px;
    --card-width: 600px;
    --card-height: 320px;
    --card: var(--white);
    position: absolute;
    inset: 0;
    background: var(--red);
    color: var(--white);
    transition:
      background-color var(--move) var(--ease-move),
      color var(--move) var(--ease-move);
  }

  .field[data-page='projects'] {
    --card-width: 82cqw;
    --card-height: calc(100cqh - var(--nav) * 2);
    background: var(--ink);
  }

  .field[data-page='scratchpad'] {
    --card-width: 76cqw;
    --card-height: calc(100cqh - var(--nav) * 2);
    background: var(--gold);
    color: var(--ink);
  }

  .field[data-page='contact'] {
    --card-width: 820px;
    --card-height: 240px;
    --card: var(--red);
    background: var(--white);
    color: var(--ink);
  }

  .card {
    position: absolute;
    top: calc((100cqh - var(--card-height)) / 2);
    left: calc((100cqw - var(--card-width)) / 2);
    width: var(--card-width);
    height: var(--card-height);
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-lg);
    background: var(--card);
    color: var(--ink);
    transition:
      background-color var(--move) var(--ease-move),
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      width var(--move) var(--ease-move),
      height var(--move) var(--ease-move);
  }

  /* Sized from the card's final shape and centered on it, so nothing reflows while it grows. */
  .inside {
    position: absolute;
    top: 50%;
    left: 50%;
    width: var(--inside-width);
    height: var(--inside-height);
    margin-top: calc(var(--inside-height) / -2);
    margin-left: calc(var(--inside-width) / -2);
    padding: var(--pad);
  }

  .title {
    --inside-width: 600px;
    --inside-height: 320px;
    display: grid;
    align-content: center;
    justify-items: center;
    gap: var(--space-6);
    font-family: var(--display);
    font-size: var(--card-size);
    font-stretch: var(--display-stretch);
    font-weight: var(--card-weight);
    letter-spacing: var(--card-tracking);
    line-height: 1.1;
    text-transform: var(--card-case);
    white-space: nowrap;
  }

  /* Letter spacing also lands after the last letter, so pull the line back to true center. */
  .title > * {
    margin-right: calc(var(--card-tracking) * -1);
    font-size: inherit;
    font-weight: inherit;
  }

  .role {
    color: var(--red-text);
  }

  .work,
  .notes {
    --inside-height: calc(100cqh - var(--nav) * 2);
  }

  .work {
    --inside-width: 82cqw;
    display: grid;
    grid-template-columns: 1fr 58%;
    gap: var(--pad);
    padding: var(--space-4) var(--space-4) var(--space-4) var(--pad);
  }

  .names {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
    padding: var(--space-6) 0;
  }

  .picture {
    position: relative;
    overflow: hidden;
    border-radius: calc(var(--corner-lg) - var(--space-3));
  }

  .notes {
    --inside-width: 76cqw;
    display: grid;
    align-content: center;
  }

  .write {
    --inside-width: 820px;
    --inside-height: 240px;
    --link-hover: var(--ink);
    color: var(--white);
    display: grid;
    align-content: center;
    justify-items: center;
    gap: var(--space-8);
  }

  .email {
    font-family: var(--display);
    font-size: calc(var(--size-email) * var(--display-scale));
    font-stretch: var(--display-stretch);
    font-weight: var(--display-weight);
    letter-spacing: calc(var(--display-tracking) * 0.5);
    line-height: 1.1;
    transition: color var(--hover);
  }

  .email:hover {
    color: var(--ink);
  }

  nav {
    position: absolute;
    bottom: var(--pad);
    left: 50%;
    display: flex;
    gap: var(--space-8);
    transform: translateX(-50%);
  }

  nav a {
    padding: var(--space-1) 0;
    border-bottom: var(--ring) solid transparent;
    transition: border-color var(--hover);
  }

  nav a:hover,
  nav a[aria-current] {
    border-color: currentColor;
  }
</style>
