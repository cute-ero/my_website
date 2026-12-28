<script lang="ts">
  import Job from './experience/Job.svelte';
  import Jobs from './experience/Jobs.svelte';
  import School from './experience/School.svelte';
  import Intro from './home/Intro.svelte';
  import Latest from './home/Latest.svelte';
  import { placeOf, sizeOf } from './lib/layouts';
  import type { Page, Places } from './lib/place';
  import { usedIn } from './lib/stack';
  import { arrive, leave } from './lib/turns';
  import Nav from './Nav.svelte';
  import Projects from './projects/Projects.svelte';
  import Shelf from './projects/Shelf.svelte';
  import Note from './scratchpad/Note.svelte';
  import Sections from './scratchpad/Sections.svelte';
  import Titles from './scratchpad/Titles.svelte';

  let { page, places }: { page: Page; places: Places } = $props();

  // The tool that is pressed on the home page. Everything made with it stays bright.
  let tool = $state<string>();
  const lit = $derived(page === 'home' ? usedIn(tool) : undefined);
</script>

<div class={['site', { away: page !== 'home' }]} data-ground="ink" data-page={page}>
  <section class="sheet" data-ground="red" style={placeOf(page, 'red')}>
    {#if page === 'home' || page === 'experience'}
      <!-- The jobs stay on the sheet from home to experience and spread out with it. -->
      <div class="fill" in:arrive out:leave>
        <Jobs open={places.experience?.item} spread={page === 'experience'} {lit} />
      </div>
    {:else if page === 'scratchpad'}
      <div class="inside" style={sizeOf('scratchpad', 'red')} in:arrive out:leave>
        <Sections place={places.scratchpad} />
      </div>
    {/if}
  </section>

  <section class="sheet" data-ground="gold" style={placeOf(page, 'gold')}>
    {#if page === 'home'}
      <div class="inside" style={sizeOf('home', 'gold')} in:arrive out:leave><Latest /></div>
    {:else if page === 'experience'}
      <div class="inside" style={sizeOf('experience', 'gold')} in:arrive out:leave>
        <School open={places.experience?.item} />
      </div>
    {:else if page === 'scratchpad'}
      <div class="inside" style={sizeOf('scratchpad', 'gold')} in:arrive out:leave>
        <Titles place={places.scratchpad} />
      </div>
    {/if}
  </section>

  <main class="sheet" data-ground="white" style={placeOf(page, 'white')}>
    {#if page === 'home'}
      <div class="inside" style={sizeOf('home', 'white')} in:arrive out:leave><Intro bind:tool /></div>
    {:else if page === 'experience'}
      <div class="inside" style={sizeOf('experience', 'white')} in:arrive out:leave>
        <Job open={places.experience?.item} />
      </div>
    {:else if page === 'projects'}
      <div class="inside" style={sizeOf('projects', 'white')} in:arrive out:leave>
        <Projects place={places.projects} />
      </div>
    {:else}
      <div class="inside" style={sizeOf('scratchpad', 'white')} in:arrive out:leave>
        <Note place={places.scratchpad} />
      </div>
    {/if}
  </main>

  <div class="above">
    <Shelf {page} open={places.projects?.item} {lit} />
    <Nav {page} />
  </div>
</div>

<style>
  .site {
    --gap: 16px;
    --margin: 40px;
    --dock: 72px;
    --pad: clamp(32px, 3.4cqw, 48px);

    --wide: min(100cqw - 2 * var(--margin), 1560px);
    --tall-home: min(100cqh - 2 * var(--margin), 920px);
    --tall-away: min(100cqh - var(--margin) - var(--dock), 880px);

    --side: clamp(372px, 29cqw, 440px);
    --red-home: calc(var(--tall-home) * 0.56);
    --jobs: clamp(420px, 34cqw, 520px);
    --school: 168px;

    /* How far down the row of projects on the home page is. */
    --row: calc(var(--tall-home) * 0.5 - 58px);
    --sections: clamp(200px, 15cqw, 232px);
    --titles: clamp(340px, 28cqw, 420px);

    --left: calc((100cqw - var(--wide)) / 2);
    --top: calc((100cqh - var(--tall-home)) / 2);

    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  .away {
    --top: calc((100cqh - var(--tall-away) - var(--dock) + var(--margin)) / 2);
  }

  .sheet {
    position: absolute;
    contain: strict;
    overflow: hidden;
    border-radius: var(--corner-lg);
    transition:
      top var(--move) var(--ease-move),
      left var(--move) var(--ease-move),
      width var(--move) var(--ease-move),
      height var(--move) var(--ease-move),
      z-index 0s var(--move);
  }

  /* Red and gold cross the page over the white sheet. Only on the projects page they wait
     under it: they dive at once, and come back up when they are out from under it. */
  [data-ground='red'],
  [data-ground='gold'] {
    z-index: 1;
  }

  [data-page='projects'] .sheet {
    z-index: 0;
    transition-delay: 0s;
  }

  .above {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
  }

  .above :global(a) {
    pointer-events: auto;
  }

  .inside {
    position: absolute;
    top: 0;
    left: 0;
  }

  .fill {
    position: absolute;
    inset: 0;
  }
</style>
