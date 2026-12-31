<script lang="ts">
  import { LINKS, NAME, PLACE, ROLE } from './lib/content';
  import type { Look, Page } from './lib/looks';
  import { arrive, flood, leave, stay } from './lib/turns';
  import { IDEAS as EXPERIENCE } from './pages/experience/ideas';
  import { IDEAS as PROJECTS } from './pages/projects/ideas';
  import { IDEAS as SCRATCHPAD } from './pages/scratchpad/ideas';

  let { page, look }: { page: Page; look: Look } = $props();

  // Every page owns one color: its picture, its nav spot and its whole screen share it.
  const GROUNDS: Record<Page, string> = {
    home: 'red',
    experience: 'deep',
    projects: 'ink',
    scratchpad: 'gold',
  };

  const ideas = $derived({
    experience: EXPERIENCE[look.experience - 1],
    projects: PROJECTS[look.projects - 1],
    scratchpad: SCRATCHPAD[look.scratchpad - 1],
  });
  const idea = $derived(page === 'home' ? undefined : ideas[page]);
  const pictures: Partial<Record<Page, HTMLElement>> = $state({});
</script>

<div class={['site', { away: page !== 'home' }]} data-home={look.home}>
  {#key page}
    <div class="field" data-ground={GROUNDS[page]} in:flood={{ from: pictures[page] }} out:stay></div>
  {/key}

  <main class="card" data-ground="white" style:--page-width={idea?.width} style:--page-height={idea?.height}>
    {#if idea}
      {#key idea}
        <!-- The size is set here too, so a page keeps its shape while it leaves. -->
        <div
          class="inside"
          style:--page-width={idea.width}
          style:--page-height={idea.height}
          in:arrive|global
          out:leave|global
        >
          <idea.Page />
        </div>
      {/key}
    {:else}
      <div class="title" in:arrive out:leave>
        <h1>{NAME}</h1>
        <p class="role">{ROLE}</p>
        <p>{PLACE}</p>
      </div>
    {/if}
  </main>

  <nav aria-label="Main">
    <a class="spot home" href="#home" tabindex={page === 'home' ? -1 : undefined}>
      <span class="picture" data-ground="red" bind:this={pictures.home}>
        <svg viewBox="0 0 240 180"><rect x="46" y="52" width="148" height="76" rx="20" /></svg>
      </span>
      <span class="word">home</span>
    </a>
    {#each Object.entries(ideas) as [name, { Mini }] (name)}
      <a class="spot {name}" href="#{name}" aria-current={page === name ? 'page' : undefined}>
        <span class="picture" data-ground={GROUNDS[name as Page]} bind:this={pictures[name as Page]}>
          <Mini />
        </span>
        <span class="word">{name}</span>
      </a>
    {/each}
  </nav>

  {#if page === 'home'}
    <ul class="links" in:arrive out:leave>
      {#each LINKS as link (link.name)}
        <li><a href={link.href} target="_blank" rel="noreferrer">{link.name}</a></li>
      {/each}
    </ul>
  {/if}
</div>

<style>
  .site {
    --dock: 128px;
    --dock-picture: 56px;
    --dock-step: 128px;
    --picture-corner: 0.17;
    --title-width: 600px;
    --title-height: 320px;
    position: absolute;
    inset: 0;
    overflow: hidden;
    color: var(--white);
  }

  /* Words that sit on the bare field. */
  .site:has(.scratchpad[aria-current]) {
    color: var(--ink);
  }

  .field {
    position: absolute;
    inset: 0;
  }

  .card {
    --width: var(--title-width);
    --height: var(--title-height);
    --top: var(--title-top);
    position: absolute;
    top: var(--top);
    left: calc(50cqw - var(--width) / 2);
    width: var(--width);
    height: var(--height);
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-lg);
    transition-property: top, left, width, height;
    transition-duration: var(--move);
    transition-timing-function: var(--ease-move);
  }

  .away .card {
    --width: var(--page-width);
    --height: var(--page-height);
    --top: calc((100cqh - var(--dock) + 40px - var(--page-height)) / 2);
  }

  /* Sized from the card's final shape and centered on it, so nothing reflows while it grows. */
  .inside,
  .title {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .inside {
    width: var(--page-width);
    height: var(--page-height);
  }

  .title {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: var(--space-6);
    width: var(--title-width);
    height: var(--title-height);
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
    color: var(--accent);
  }

  /* One spot per page: a picture with its word below. On home the spots are large and
     spread out, away from home the same spots line up at the bottom as the nav. */
  .spot {
    position: absolute;
    top: var(--y);
    left: var(--x);
    display: grid;
    grid-template-columns: 100%;
    justify-items: center;
    width: var(--w);
    transition-property: top, left, width, color;
    transition-duration: var(--move);
    transition-timing-function: var(--ease-move);
  }

  .picture {
    --lit: var(--words);
    width: 100%;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    border-radius: calc(var(--w) * var(--picture-corner));
    transition: border-radius var(--move) var(--ease-move);
  }

  .picture :global(svg) {
    width: 100%;
    height: 100%;
  }

  .picture rect {
    fill: var(--white);
  }

  /* One part of every picture lights up when it is pointed at, or when it is the open page. */
  .spot:hover .picture,
  .spot[aria-current] .picture {
    --lit: var(--accent);
  }

  .word {
    width: max-content;
    margin-top: var(--space-2);
    border-bottom: var(--ring) solid transparent;
    transition: border-color var(--hover);
  }

  .spot:hover .word,
  .spot[aria-current] .word {
    border-color: currentColor;
  }

  .away .spot {
    --w: var(--dock-picture);
    --x: calc(50cqw + var(--dock-step) * var(--place) - var(--dock-picture) / 2);
    --y: calc(100cqh - var(--dock) + 24px);
  }

  .home {
    --place: -1.5;
    --w: var(--dock-picture);
    --x: calc(50cqw + var(--dock-step) * var(--place) - var(--dock-picture) / 2);
    --y: calc(100cqh - var(--dock) + 24px);
    visibility: hidden;
    opacity: 0;
    transition: opacity var(--hover);
  }

  .away .home {
    visibility: visible;
    opacity: 1;
    transition:
      top var(--move) var(--ease-move),
      opacity 340ms 420ms;
  }

  .experience {
    --place: -0.5;
  }

  .projects {
    --place: 0.5;
  }

  .scratchpad {
    --place: 1.5;
  }

  /* Home 1: one block. The pictures stand under the title card, as wide as it is. */
  [data-home='1'] {
    --title-top: calc((100cqh - 520px) / 2);
  }

  [data-home='1']:not(.away) .spot:not(.home) {
    --w: 189px;
    --x: calc(50cqw + 205.5px * (var(--place) - 0.5) - 94.5px);
    --y: calc((100cqh - 520px) / 2 + 336px);
  }

  /* Home 2: a pinwheel. Each picture leans on another side of the title card. */
  [data-home='2'] {
    --title-height: 260px;
    --title-top: calc((100cqh - var(--title-height)) / 2);
    --lean: 24cqh;
  }

  [data-home='2']:not(.away) .spot:not(.home) {
    --w: var(--lean);
  }

  [data-home='2']:not(.away) .experience {
    --x: calc(50cqw - var(--title-width) / 2);
    --y: calc(var(--title-top) - var(--lean) * 0.75 - 46px);
  }

  [data-home='2']:not(.away) .projects {
    --x: calc(50cqw + var(--title-width) / 2 + 16px);
    --y: var(--title-top);
  }

  [data-home='2']:not(.away) .scratchpad {
    --x: calc(50cqw + var(--title-width) / 2 - var(--lean));
    --y: calc(var(--title-top) + var(--title-height) + 16px);
  }

  /* Home 3: everything lives on the card. */
  [data-home='3'] {
    --title-width: 680px;
    --title-height: 480px;
    --title-top: calc((100cqh - var(--title-height)) / 2);
  }

  [data-home='3'] .title {
    align-content: start;
    padding-top: 72px;
  }

  [data-home='3']:not(.away) .spot:not(.home) {
    --w: 168px;
    --x: calc(50cqw + 208px * (var(--place) - 0.5) - 84px);
    --y: calc(50cqh + 36px);
    color: var(--ink);
  }

  .links {
    position: absolute;
    left: var(--space-10);
    bottom: var(--space-8);
    display: flex;
    gap: var(--space-6);
    list-style: none;
  }

  .links a {
    border-bottom: var(--ring) solid transparent;
    transition: border-color var(--hover);
  }

  .links a:hover {
    border-color: currentColor;
  }
</style>
