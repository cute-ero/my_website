<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';
  import { ABOUT_ME, EXPERIENCE, PROJECTS, QUICK_LINKS, type Item } from '../../src/lib/glance';
  import { BLOGS, SECTIONS } from '../../src/lib/notes';
  import Doors from '../../src/home/Doors.svelte';
  import Words from '../../src/showcase/pde/Words.svelte';
  import Go from '../../src/site/Go.svelte';
  import Bar from '../shared/Bar.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import Fold from '../shared/Fold.svelte';
  import { entriesOf, groundOf, type Entry } from '../shared/notes';
  import { route } from '../shared/route.svelte';
  import Top from '../shared/Top.svelte';

  // Every heading is always on the screen. The ones still to come wait at the bottom, like folders in a
  // drawer, and a press on one goes there. Names open where they are touched.
  const HOME = ['About Me', 'Quick Links', 'Experience', 'Projects'];

  const isHome = $derived(route.place.part === 'home');
  const titles = $derived(isHome ? HOME : SECTIONS.map(({ name }) => name));

  function goTo(event: MouseEvent) {
    const folder = event.currentTarget as HTMLElement;
    const inside = folder.nextElementSibling as HTMLElement;
    // On the scratchpad the inside starts under the lower part of its folder.
    const over = parseFloat(getComputedStyle(inside).marginTop);
    const top = inside.offsetTop - over - folder.offsetHeight;
    scrollTo({ top, behavior: prefersReducedMotion.current ? 'instant' : 'smooth' });
  }
</script>

<Top />
{#key isHome}
  <main class={['phone', isHome ? 'home' : 'notes']} style:--count={titles.length}>
    {#each titles as title, i (title)}
      <button class={['folder', { [groundOf(SECTIONS[i])]: !isHome }]} style:--i={i} onclick={goTo}>
        <span class="heading"><span class="title">{title}</span></span>
      </button>
      <section class={{ [groundOf(SECTIONS[i])]: !isHome }} aria-label={title}>
        {#if !isHome}
          {@render notes(entriesOf(SECTIONS[i]))}
        {:else if title === 'About Me'}
          <div class="me">{#each ABOUT_ME as text (text)}<Words {text} />{/each}</div>
          <Contacts />
        {:else if title === 'Quick Links'}
          <ul>{#each QUICK_LINKS as { href, name, text } (href)}{@render door(href, name, text)}{/each}</ul>
        {:else if title === 'Experience'}
          {@render items(EXPERIENCE)}
        {:else}
          {@render items(PROJECTS)}
        {/if}
      </section>
    {/each}
  </main>
{/key}
<Bar />

{#snippet items(list: Item[])}
  <ul>
    {#each list as item (item.id)}
      <Fold name={item.name} text={item.period ?? item.about}>
        <div class="points">{#each item.points as text (text)}<Words {text} />{/each}</div>
        {#if item.github}<p class="doors"><Doors {item} /></p>{/if}
      </Fold>
    {/each}
  </ul>
{/snippet}

{#snippet notes(list: Entry[])}
  <ul>
    {#each list as { id, name, href, note, section } (id)}
      {#if section === BLOGS}
        {@render door(href, name, note.date)}
      {:else}
        <Fold {name}>
          <p class="note">{note.body.join('\n\n')}</p>
          {#if note.link}<p class="doors"><Go href={note.link.href} name={note.link.name} /></p>{/if}
        </Fold>
      {/if}
    {/each}
  </ul>
{/snippet}

{#snippet door(href: string, name: string, text?: string)}
  <li>
    <a class="door" {href}><strong>{name}</strong>{#if text}<span>{text}</span>{/if}</a>
  </li>
{/snippet}

<style>
  main {
    --step: 3.25rem;
    --over: 0rem;
    position: relative;
    padding: var(--top) 0 var(--dock);
  }

  /* The heading stays at the top while its things go by, and waits at the bottom before that. */
  .folder {
    position: sticky;
    top: 0;
    bottom: calc(var(--dock) + var(--step) * (var(--count) - 1 - var(--i)) - var(--over));
    z-index: calc(var(--i) + 1);
    display: block;
    width: 100%;
    height: calc(var(--step) + var(--over));
    padding: 0 var(--side) var(--over);
    background: var(--page);
  }

  .folder .heading {
    align-items: baseline;
    line-height: var(--step);
  }

  .title {
    white-space: nowrap;
    font-size: var(--size-lead);
    font-weight: 600;
  }

  .home {
    --heading: var(--gold-text);
  }

  section {
    padding: 0.5rem var(--side) 4rem;
  }

  /* The last one can still come up to the top. */
  section:last-child {
    min-height: calc(100svh - var(--dock) - var(--step));
  }

  .me {
    display: grid;
    gap: 0.75rem;
    margin-bottom: 1.25rem;
  }

  .me :global(p) {
    font-size: var(--size-read);
    line-height: 1.5;
    text-wrap: balance;
  }

  .points {
    display: grid;
    gap: 0.875rem;
  }

  .points :global(p),
  .note {
    font-size: 1rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .note {
    white-space: pre-line;
  }

  .doors {
    display: flex;
    gap: 0.625rem;
    margin-top: 1.25rem;
  }

  .door {
    display: grid;
    align-content: center;
    gap: 0.125rem;
    min-height: 3.5rem;
    padding-block: 0.75rem;
  }

  .door strong {
    font-size: var(--size-read);
    font-weight: 600;
    line-height: 1.35;
    text-wrap: balance;
  }

  .door span {
    color: var(--quiet);
    font-size: 0.875rem;
  }

  /* On the scratchpad they are real folders: every one has the color of its section, and round corners
     that lie over the one before. */
  .notes {
    --step: 3.25rem;
    --over: 1.375rem;
  }

  .notes .folder {
    height: calc(var(--step) + var(--over));
    margin-top: calc(var(--over) * -1);
    color: var(--ink);
    background: var(--ground);
    border-radius: var(--over) var(--over) 0 0;
    corner-shape: squircle;
  }

  .notes .folder:first-child {
    margin-top: 0;
  }

  .notes section {
    position: relative;
    margin-top: calc(var(--over) * -1);
    padding-bottom: calc(2rem + var(--over));
    --open: var(--ink);
    color: var(--ink);
    background: var(--ground);
  }

  .notes section:last-child {
    margin-bottom: calc(var(--dock) * -1);
    padding-bottom: calc(var(--dock) + 2rem);
  }
</style>
