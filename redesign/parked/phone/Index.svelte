<script lang="ts">
  import { flushSync } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { ABOUT_ME, EXPERIENCE, itemOf, PROJECTS } from '../../src/lib/glance';
  import { noteById, sectionOf, SECTIONS } from '../../src/lib/notes';
  import Doors from '../../src/home/Doors.svelte';
  import Facts from '../../src/home/Facts.svelte';
  import NoteWords from '../../src/scratchpad/NoteWords.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import Go from '../../src/site/Go.svelte';
  import Bar from '../shared/Bar.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import { entriesOf, groundOf } from '../shared/notes';
  import { route } from '../shared/route.svelte';
  import Top from '../shared/Top.svelte';
  import Whole from '../shared/Whole.svelte';

  // Everything is on one screen that does not scroll. What is pressed takes the whole screen.
  const LISTS = [
    { title: 'Experience', items: EXPERIENCE },
    { title: 'Projects', items: PROJECTS },
  ];

  const isHome = $derived(route.place.part === 'home');
  const item = $derived(itemOf(route.place.item));
  const note = $derived(noteById(route.place.item));
  const section = $derived(note ? sectionOf(note) : SECTIONS.find(({ id }) => id === route.place.item));
  const ground = $derived(!isHome && section ? groundOf(section) : undefined);

  const COLORS: Record<string, string> = { 'on-gold': '--gold', 'on-red': '--red', 'on-ink': '--ground-ink' };

  // The tile that is growing into the screen, or shrinking back.
  let moving = $state<string>();

  const tileIn = (id: string | undefined) => SECTIONS.find((one) => one.id === id)?.id;

  $effect(() => {
    route.turn = async (next, show) => {
      const isInside = next.part === 'scratchpad' && route.place.part === 'scratchpad' && !next.blog && !route.place.blog;
      const id = tileIn(next.item) ?? tileIn(route.place.item);
      const isTile = isInside && id && (!next.item || !route.place.item);
      if (!isTile || !document.startViewTransition || prefersReducedMotion.current) {
        show();
        return;
      }
      const page = document.documentElement;
      page.dataset.tile = next.item ? 'grows' : 'shrinks';
      page.style.setProperty('--tile', `var(${COLORS[groundOf(SECTIONS.find((one) => one.id === id)!)]})`);
      flushSync(() => (moving = id));
      await document.startViewTransition(show).finished;
      moving = undefined;
      delete page.dataset.tile;
    };
    return () => (route.turn = (_, show) => show());
  });
</script>

<Top {ground} />
<main class="phone">
  {#if isHome}
    <Whole shown={item}>
      {#if item}
        <Facts name={item.name} period={item.period} points={item.points} isTitle={item.id === 'breader'} />
      {:else}
        <div class="about">{#each ABOUT_ME as text (text)}<Words {text} />{/each}</div>
        <div class="lists">
          {#each LISTS as { title, items } (title)}
            <section>
              <div class="heading"><h2>{title}</h2></div>
              <ul>
                {#each items as { id, name } (id)}<li><a href="/#home/{id}">{name}</a></li>{/each}
              </ul>
            </section>
          {/each}
        </div>
      {/if}
      {#snippet foot()}
        {#if item}<a href="/#home">&lt; back</a><Doors {item} />{:else}<Contacts />{/if}
      {/snippet}
    </Whole>
  {:else if section}
    <div style:view-transition-name={moving ? 'tile' : undefined}>
      <Whole shown={note} {ground}>
        {#if note}
          <NoteWords {note} />
        {:else}
          <div class="heading"><h2>{section.name}</h2></div>
          <ul class="titles">
            {#each entriesOf(section) as { id, name, href } (id)}<li><a {href}>{name}</a></li>{/each}
          </ul>
        {/if}
        {#snippet foot()}
          <a href={note ? `/scratchpad#${section.id}` : '/scratchpad'}>&lt; back</a>
          {#if note?.link}<Go href={note.link.href} name={note.link.name} />{/if}
        {/snippet}
      </Whole>
    </div>
  {:else}
    <div class="tiles">
      {#each SECTIONS as one (one.id)}
        <a
          href="/scratchpad#{one.id}"
          class={groundOf(one)}
          style:grid-area={one.id}
          style:view-transition-name={moving === one.id ? 'tile' : undefined}
        >
          <h2>{one.name}</h2>
          <p>{one.notes[0].name}</p>
        </a>
      {/each}
    </div>
  {/if}
</main>
<Bar {ground} />

<style>
  main {
    --heading: var(--gold-text);
  }

  /* On a ground the headings have the color of its words. */
  main :global([class*='on-']) {
    --heading: var(--ink);
  }

  .about {
    display: grid;
    gap: 0.75rem;
  }

  .about :global(p) {
    font-size: var(--size-read);
    line-height: 1.5;
    text-wrap: balance;
  }

  /* The names are at the thumb, and the space is over them. */
  .lists {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem 1.5rem;
    padding-top: 2rem;
    margin-top: auto;
  }

  h2 {
    font-size: clamp(var(--size-text), 4.7vw, var(--size-lead));
  }

  .lists ul {
    margin-top: 0.75rem;
  }

  .lists a {
    display: grid;
    align-items: center;
    min-height: 3.75rem;
    font-size: clamp(var(--size-text), 4.2vw, 1rem);
    font-weight: 600;
    line-height: 1.35;
  }

  .titles {
    margin-top: 0.75rem;
  }

  .titles a {
    display: grid;
    align-items: center;
    min-height: 3.5rem;
    padding-block: 0.5rem;
    font-size: var(--size-read);
    font-weight: 600;
    line-height: 1.35;
    text-wrap: balance;
  }

  a:active {
    opacity: 0.5;
  }

  .tiles {
    display: grid;
    grid-template: 'blogs blogs' 1.2fr 'interesting ideas' 1fr 'interesting links' 0.7fr / 1.1fr 1fr;
    gap: 0.5rem;
    height: 100vh;
    height: 100svh;
    min-height: 32rem;
    padding: var(--top) var(--gutter) var(--dock);
  }

  .tiles a {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.75rem;
    min-width: 0;
    padding: min(1.125rem, 4.5vw);
    color: var(--ink);
    background: var(--ground);
    border-radius: var(--corner-md);
    corner-shape: squircle;
    overflow: hidden;
  }

  .tiles p {
    color: var(--quiet);
    font-size: clamp(0.8125rem, 4vw, var(--size-text));
    line-height: 1.4;
  }

  .tiles a:first-child p {
    color: var(--ink);
    font-size: min(var(--size-title), 5.8vw);
    font-weight: 600;
    line-height: 1.3;
  }

  /* Two columns of names have no room on the smallest screens. */
  @media (width < 18rem) {
    .lists {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
