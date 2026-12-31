<script lang="ts">
  import { noteById, SECTIONS, type Section } from '../lib/notes';
  import Back from '../scratchpad/Back.svelte';
  import { groundOf } from '../scratchpad/grounds';
  import NoteWords from '../scratchpad/NoteWords.svelte';
  import Go from '../site/Go.svelte';
  import { addressOfNote, sectionAt } from './places';
  import Whole from './Whole.svelte';

  // The scratchpad on a phone: four tiles on one screen. A pressed tile grows into the whole screen, with
  // its list, and a note opens in there.

  // The id of a section or a note, from the address, and the section whose tile grows or shrinks (pad.css).
  let { open, tile }: { open?: string; tile?: Section } = $props();

  const section = $derived(sectionAt({ part: 'scratchpad', item: open }));
  const note = $derived(noteById(open));

  // On the whole page, so its name and icons and what is behind it have a color that fits (pad.css).
  $effect(() => {
    if (!section) return;
    const { dataset } = document.documentElement;
    dataset.ground = groundOf(section);
    return () => delete dataset.ground;
  });
</script>

<h1 class="unseen">Scratchpad</h1>
{#if section}
  <Whole ground={groundOf(section)}>
    {#if note}
      <NoteWords {note} />
    {:else}
      <div class="heading"><h2>{section.name}</h2></div>
      <ul>
        {#each section.notes as one (one.id)}<li><a href={addressOfNote(section, one)}>{one.name}</a></li>{/each}
      </ul>
    {/if}
    {#snippet foot()}
      <Back />
      {#if note?.link}<Go href={note.link.href} name={note.link.name} />{/if}
    {/snippet}
  </Whole>
{:else}
  <div class="tiles">
    {#each SECTIONS as one (one.id)}
      <a href="/scratchpad#{one.id}" class={[groundOf(one), { grown: one === tile }]} style:grid-area={one.id}>
        <h2>{one.name}</h2>
        <p>{one.notes[0].name}</p>
      </a>
    {/each}
  </div>
{/if}

<style>
  :global(main:has(.tiles, .whole)) {
    padding: 0;
  }

  h2 {
    font-size: clamp(var(--size-text), 4.7vw, var(--size-lead));
  }

  ul {
    margin-top: 0.75rem;
  }

  li a {
    display: grid;
    align-items: center;
    min-height: 3.5rem;
    padding-block: 0.5rem;
    font-size: var(--size-read);
    font-weight: 600;
    line-height: 1.35;
    text-wrap: balance;
  }

  li a:active {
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
    background: var(--ground);
    border-radius: var(--corner-md);
    corner-shape: squircle;
    overflow: hidden;
  }

  /* So the longest word has room on the smallest screens. */
  .tiles h2 {
    font-size: clamp(var(--size-small), 5.4vw, var(--size-lead));
  }

  .tiles p {
    color: var(--quiet);
    font-size: clamp(0.8125rem, 4vw, var(--size-text));
    line-height: 1.4;
  }

  .tiles a:first-child p {
    color: var(--ink);
    font-size: clamp(var(--size-text), 3.4svh, min(var(--size-title), 5.8vw));
    font-weight: 600;
    line-height: 1.3;
  }

  /* A phone that lies on its side has room for all four beside each other. */
  @media (width >= 40rem) and (height < 35rem) {
    .tiles {
      grid-template: 'blogs interesting ideas links' 1fr / 1.6fr 1fr 1fr 1fr;
      min-height: 0;
    }
  }
</style>
