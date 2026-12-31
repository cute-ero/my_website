<script lang="ts" module>
  // Where each wheel was left, so going back finds it there.
  const left = { home: -1, scratchpad: 0 };
</script>

<script lang="ts">
  import { flushSync } from 'svelte';
  import { TIME } from '../../src/lib/dots';
  import { ABOUT_ME, EXPERIENCE, PROJECTS, type Item } from '../../src/lib/glance';
  import { BLOGS } from '../../src/lib/notes';
  import Doors from '../../src/home/Doors.svelte';
  import NoteWords from '../../src/scratchpad/NoteWords.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import DotsBox from '../../src/site/DotsBox.svelte';
  import Go from '../../src/site/Go.svelte';
  import Bar from '../shared/Bar.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import { ENTRIES } from '../shared/notes';
  import Roll from '../shared/Roll.svelte';
  import { route } from '../shared/route.svelte';
  import Top from '../shared/Top.svelte';

  // The thumb rolls the names and the words over them follow. As on the wide home, the jobs are on one
  // side of About Me and the projects on the other.
  const ME: Item = { id: 'me', name: 'About Me', about: '', points: ABOUT_ME };
  const ITEMS = [...EXPERIENCE.toReversed(), ME, ...PROJECTS];

  const isHome = $derived(route.place.part === 'home');
  if (left.home < 0) left.home = ITEMS.findIndex(({ id }) => id === (route.place.item ?? 'me'));

  let homeAt = $state(left.home);
  let noteAt = $state(left.scratchpad);
  $effect(() => {
    left.home = homeAt;
    left.scratchpad = noteAt;
  });

  const item = $derived(ITEMS[homeAt]);
  const entry = $derived(ENTRIES[noteAt]);
  const isJob = $derived(EXPERIENCE.includes(item));

  function titleOf(one: Item) {
    if (one === ME) return ME.name;
    return isJob ? 'Experience' : 'Projects';
  }

  // One point at a time, and sideways for the next one.
  let pages = $state<HTMLElement>();
  let page = $state(0);
  function onscroll() {
    if (!isChanging) page = Math.round(pages!.scrollLeft / pages!.clientWidth);
  }

  // While words change, only the point on the screen is there, so no dots come from the ones beside it.
  let isChanging = $state(false);
  let timer: ReturnType<typeof setTimeout>;
  const points = $derived(isChanging ? [item.points[page]] : item.points);

  function pick(next: number) {
    flushSync(() => (isChanging = true));
    page = 0;
    homeAt = next;
    clearTimeout(timer);
    timer = setTimeout(() => (isChanging = false), TIME);
  }
</script>

<Top ground={isHome ? undefined : entry.ground} />
<main class={['phone', { home: isHome }]}>
  {#if isHome}
    <div class="stage">
      <DotsBox shown={item}>
        <div class="heading"><h2>{titleOf(item)}</h2></div>
        {#if item === ME}
          <div class="me">{#each ABOUT_ME as text (text)}<Words {text} />{/each}</div>
        {:else}
          {#if isJob}<p class="role">{item.about}<br />{item.period}</p>{/if}
          <ul class="pages" bind:this={pages} {onscroll}>
            {#each points as text (text)}<li><Words {text} /></li>{/each}
          </ul>
        {/if}
      </DotsBox>
    </div>
    <div class="under">
      {#if item === ME}
        <Contacts />
      {:else}
        <p class="ticks" aria-label="{page + 1} of {item.points.length}">
          {#each item.points as text, i (text)}<i class={{ on: i === page }}></i>{/each}
        </p>
        <Doors {item} />
      {/if}
    </div>
    <Roll names={ITEMS} bind:at={() => homeAt, pick} label="Jobs and projects" />
  {:else}
    <div class="stage notes">
      <DotsBox shown={entry} ground={entry.ground}>
        {#if entry.section === BLOGS}
          <div class="heading"><h2>{entry.section.name}</h2></div>
          <p class="small">{entry.note.date}, {entry.note.minutes} min</p>
          <p class="line">{entry.note.line}</p>
        {:else}
          <NoteWords note={entry.note} />
        {/if}
        {#snippet footer()}
          <footer>
            {#if entry.section === BLOGS}<Go href={entry.href} name="Read" />{/if}
            {#if entry.note.link}<Go href={entry.note.link.href} name={entry.note.link.name} />{/if}
          </footer>
        {/snippet}
      </DotsBox>
    </div>
    <Roll names={ENTRIES} bind:at={noteAt} label="Notes" isLong />
  {/if}
</main>
<Bar />

<style>
  main {
    display: grid;
    grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
    height: 100vh;
    height: 100svh;
    padding-bottom: var(--dock);
  }

  .home {
    --heading: var(--gold-text);
    grid-template-rows: minmax(0, 1fr) auto auto;
  }

  .stage {
    display: grid;
    min-height: 0;
  }

  .stage > :global(.box) {
    grid-template-rows: minmax(0, 1fr) auto;
    align-content: stretch;
    min-height: 0;
    padding: calc(var(--top) + 0.5rem) var(--side) 0;
    background: var(--page);
    border-radius: 0;
  }

  .notes {
    margin-bottom: 0.5rem;
  }

  .notes > :global(.box) {
    border-radius: 0 0 var(--corner-lg) var(--corner-lg);
  }

  .stage :global(.inside) {
    min-height: 0;
    overflow: hidden auto;
    overscroll-behavior: contain;
  }

  h2 {
    font-size: var(--size-lead);
  }

  .me,
  .pages {
    margin-top: 1.25rem;
  }

  .me {
    display: grid;
    gap: 1rem;
  }

  .role {
    margin-top: 0.75rem;
    color: var(--quiet);
    font-size: var(--size-small);
    line-height: 1.5;
  }

  .role + .pages {
    margin-top: 0.875rem;
  }

  /* From edge to edge, so a point slides out of the screen and not out of a box. */
  .pages {
    display: flex;
    margin-inline: calc(var(--side) * -1);
    overflow: auto hidden;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .pages li {
    flex: 0 0 100%;
    padding-inline: var(--side);
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .me :global(p),
  .pages :global(p) {
    font-size: min(1.25rem, 5.6vw);
    line-height: 1.45;
    text-wrap: pretty;
  }

  .under {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    height: 4rem;
    padding-inline: var(--side);
  }

  .under > :global(ul) {
    flex: 1;
  }

  .ticks {
    display: flex;
    gap: 0.375rem;
    margin-right: auto;
  }

  .ticks i {
    width: 1rem;
    height: 0.1875rem;
    background: var(--faint);
    border-radius: 0.125rem;
  }

  .ticks .on {
    background: var(--ink);
  }

  .small {
    margin-top: 0.25rem;
    color: var(--quiet);
    font-size: var(--size-small);
  }

  .line {
    margin-top: 1rem;
    font-size: min(1.25rem, 5.6vw);
    line-height: 1.45;
    text-wrap: pretty;
  }

  footer {
    display: flex;
    gap: 0.625rem;
    align-items: center;
    min-height: 1.25rem;
  }

  footer:has(> :global(a)) {
    min-height: 4.5rem;
  }

  /* On its side a phone has no room for a wheel under the words, so it stands beside them. */
  @media (height < 30rem) {
    main {
      grid-template: minmax(0, 1fr) auto / minmax(0, 4fr) minmax(0, 3fr);
    }

    main > :global(.wheel) {
      grid-area: 1 / 2 / -1 / 3;
      align-self: end;
    }

    .notes {
      grid-row: 1 / -1;
    }
  }
</style>
