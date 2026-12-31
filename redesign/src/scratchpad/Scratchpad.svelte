<script lang="ts">
  import type { Row } from '../lib/glance';
  import { BLOGS, FINDS, IDEAS, INTERESTING, noteById, sectionOf, type Section } from '../lib/notes';
  import DotsBox from '../site/DotsBox.svelte';
  import Go from '../site/Go.svelte';
  import Names from '../site/Names.svelte';
  import { groundOf } from './grounds';
  import NoteWords from './NoteWords.svelte';

  // The ids of the note that is open, from the address, and of the blog that was open last.
  let { open, lastBlog }: { open?: string; lastBlog?: string } = $props();

  // Something is always open next to the lists.
  const note = $derived(noteById(open) ?? INTERESTING.notes[0]);

  const blogs = $derived(
    BLOGS.notes.map(({ id, name, date }): Row => {
      return { href: `/scratchpad/${id}`, name, aside: date, wasOpen: id === lastBlog };
    }),
  );

  function rowsOf(section: Section): Row[] {
    return section.notes.map(({ id, name }) => ({ href: `/scratchpad#${id}`, name, isOpen: id === note.id }));
  }

  // A link also says where it goes.
  const finds = $derived(rowsOf(FINDS).map((row, i) => ({ ...row, text: FINDS.notes[i].link?.name })));
</script>

<!-- One screen that never scrolls: every list shows its newest five and scrolls inside its box. A phone
     has one of its own (src/pad). The open note stands on the color of the list it came from. -->
<div class="scratchpad">
  <h1 class="unseen">Scratchpad</h1>

  <div class="blogs">{@render box(BLOGS, blogs, '0.95rem')}</div>
  {@render box(INTERESTING, rowsOf(INTERESTING), '1.5rem')}
  <div class="open">
    <DotsBox shown={note} ground={groundOf(sectionOf(note))}>
      <NoteWords {note} />
      {#snippet footer()}
        {#if note.link}<footer><Go href={note.link.href} name={note.link.name} /></footer>{/if}
      {/snippet}
    </DotsBox>
  </div>
  <div class="side">
    {@render box(IDEAS, rowsOf(IDEAS), '2.375rem')}
    {@render box(FINDS, finds, '1.25rem')}
  </div>
</div>

{#snippet box(section: Section, rows: Row[], gap: string)}
  <Names title={section.name} {rows} {gap} ground={groundOf(section)} />
{/snippet}

<style>
  /* As big as a window in the showcase with its blocks, and in the same place. The boxes lie close
     together like those blocks, and their seams do not line up. */
  .scratchpad {
    --gap: 0.5rem;
    display: grid;
    grid-template: 'blogs blogs side' auto 'list open side' 1fr / 9.75fr 14.5fr 9.75fr;
    gap: var(--gap);
    width: calc(var(--cell) * 34);
    height: calc(var(--cell) * 18.5);
    margin: max(var(--cell) * 2.25, 50vh - var(--cell) * 8.75) auto 0;
  }

  .blogs {
    display: grid;
    grid-area: blogs;
  }

  .blogs :global(strong) {
    font-size: var(--size-read);
  }

  /* The newest blog is the first thing to read. */
  .blogs :global(li:first-child strong) {
    font-size: var(--size-title);
    line-height: 1.3;
    text-wrap: balance;
  }

  /* Links last, as on a phone, so the two ink boxes do not touch. */
  .side {
    display: grid;
    grid-area: side;
    grid-template-rows: 1fr auto;
    gap: var(--gap);
  }

  /* As tall as the lists beside it, however long the note is. */
  .open {
    display: grid;
    grid-area: open;
    grid-template-rows: minmax(0, 1fr);
    contain: size;
  }

  /* Lines close enough that a long note fits under the big newest blog. */
  .open :global(p) {
    line-height: 1.4;
  }

  /* The row that is open is cut out of its box: ground and words change places. */
  .scratchpad :global(a[aria-current]) {
    --quiet: color-mix(in srgb, var(--shade) 80%, var(--ink));
    color: var(--shade);
  }

  .scratchpad :global(a[aria-current])::before {
    background: var(--ink);
  }

  footer {
    display: flex;
    margin-top: 1rem;
  }
</style>
