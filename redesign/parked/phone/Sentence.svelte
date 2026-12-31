<script lang="ts">
  import { itemOf } from '../../src/lib/glance';
  import { noteById } from '../../src/lib/notes';
  import Doors from '../../src/home/Doors.svelte';
  import Facts from '../../src/home/Facts.svelte';
  import NoteWords from '../../src/scratchpad/NoteWords.svelte';
  import Go from '../../src/site/Go.svelte';
  import Bar from '../shared/Bar.svelte';
  import Contacts from '../shared/Contacts.svelte';
  import { NEWEST } from '../shared/notes';
  import { route } from '../shared/route.svelte';
  import Top from '../shared/Top.svelte';
  import Whole from '../shared/Whole.svelte';

  // Home is one text that says all of it, and every name in it opens. Real facts, the names from glance.ts.
  type Piece = string | { id: string; name: string };
  const TEXT: Piece[][] = [
    [
      "I'm a software engineer in Jaipur, India. I build applied AI at ",
      { id: 'pde', name: 'Precision Design & Engineering' },
      '. I made AI voices faster with ',
      { id: 'anthology', name: 'Anthology' },
      ', cofounded ',
      { id: 'anchorate', name: 'Anchorate' },
      ' and interned at ',
      { id: 'blinkadz', name: 'BlinkAdz' },
      '.',
    ],
    [
      'I also made ',
      { id: 'breader', name: 'Breader' },
      ', an e\u2011reader, ',
      { id: 'jello', name: 'Jello' },
      ', a music studio, ',
      { id: 'paribelle', name: 'PariBelle' },
      ", my family's shop, and ",
      { id: 'dodo', name: 'Dodo' },
      ', a web framework.',
    ],
  ];

  const isHome = $derived(route.place.part === 'home');
  const item = $derived(isHome ? itemOf(route.place.item) : undefined);
  const note = $derived(isHome ? undefined : noteById(route.place.item));
  const ground = $derived(note && NEWEST.find((entry) => entry.note === note)?.ground);
</script>

<Top {ground} />
<main class="phone">
  {#key isHome}
    <Whole shown={item ?? note} {ground}>
      {#if item}
        <Facts name={item.name} period={item.period} points={item.points} isTitle={item.id === 'breader'} />
      {:else if note}
        <NoteWords {note} />
      {:else if isHome}
        <div class="text">
          {#each TEXT as pieces, i (i)}
            <p>
              {#each pieces as piece, at (at)}{#if typeof piece === 'string'}{piece}{:else}<a href="/#home/{piece.id}">{piece.name}</a>{/if}{/each}
            </p>
          {/each}
        </div>
      {:else}
        <!-- A wall of titles, the newest first, every one in the color of its section. -->
        <ul class="wall">
          {#each NEWEST as { id, name, href, ground: color } (id)}
            <li style:--letters={name.length}><a class={color} {href}>{name}</a></li>
          {/each}
        </ul>
      {/if}
      {#snippet foot()}
        {#if item}
          <a href="/#home">&lt; back</a><Doors {item} />
        {:else if note}
          <a href="/scratchpad">&lt; back</a>
          {#if note.link}<Go href={note.link.href} name={note.link.name} />{/if}
        {:else if isHome}
          <Contacts />
        {/if}
      {/snippet}
    </Whole>
  {/key}
</main>
<Bar {ground} />

<style>
  main {
    --heading: var(--gold-text);
  }

  main :global([class*='on-']) {
    --heading: var(--ink);
  }

  /* As big as the screen has room for. */
  .text {
    display: grid;
    gap: 1.25rem;
    margin-block: auto;
    color: var(--quiet);
    font-size: clamp(1rem, min(5.9vw, 3.05svh), 2rem);
    line-height: 1.62;
    text-wrap: pretty;
  }

  .text a {
    color: var(--ink);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--faint);
    text-decoration-thickness: 0.125rem;
    text-underline-offset: 0.3em;
  }

  .text a:active {
    color: var(--red-text);
    text-decoration-color: currentColor;
  }

  /* Two in a row, and the longer title gets more of it, so the seams never line up. */
  .wall {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    margin-inline: calc(var(--side) * -1 + var(--gutter));
    padding-bottom: 0.75rem;
  }

  .wall li {
    flex: var(--letters) 1 36%;
    display: grid;
  }

  .wall a {
    display: grid;
    align-items: end;
    min-height: 5.5rem;
    padding: 0.875rem;
    color: var(--ink);
    background: var(--ground);
    border-radius: 1.125rem;
    corner-shape: squircle;
    font-size: var(--size-text);
    font-weight: 600;
    line-height: 1.35;
  }

  .wall a:active {
    opacity: 0.6;
  }
</style>
