<script lang="ts">
  import type { Row } from '../lib/glance';
  import { BLOGS, FINDS, IDEAS, INTERESTING, noteById, sectionOf, type Note, type Section } from '../lib/notes';
  import DotsBox from '../site/DotsBox.svelte';
  import Go from '../site/Go.svelte';
  import Names from '../site/Names.svelte';

  // The ids of the note that is open, from the address, and of the blog that was open last.
  let { open, lastBlog }: { open?: string; lastBlog?: string } = $props();

  const note = $derived(noteById(open) ?? INTERESTING.notes[0]);

  // Every section has its own color, and the open note stands on the color of the one it came from.
  const GROUNDS = new Map([
    [BLOGS, 'on-gold'],
    [FINDS, 'on-ink'],
    [INTERESTING, 'on-ink'],
    [IDEAS, 'on-red'],
  ]);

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

  // The fewer words a note has, the bigger they are, so its box is never half empty. A button takes
  // the room of some words.
  function sizeOf({ body, link }: Note): string {
    const length = body.join(' ').length + (link ? 60 : 0);
    if (length < 110) return '1.75rem';
    if (length < 190) return 'var(--size-title)';
    if (length < 300) return 'var(--size-lead)';
    return 'var(--size-text)';
  }
</script>

<!-- One screen that never scrolls: every list shows its newest five and scrolls inside its box. -->
<div class="scratchpad">
  <h1 class="unseen">Scratchpad</h1>

  <div class="blogs"><Names title={BLOGS.name} rows={blogs} gap="1.25rem" ground={GROUNDS.get(BLOGS)} /></div>
  <Names title={INTERESTING.name} rows={rowsOf(INTERESTING)} gap="1.5rem" ground={GROUNDS.get(INTERESTING)} />
  <div class="open">
    <DotsBox shown={note} ground={GROUNDS.get(sectionOf(note))}>
      <div class="heading"><h2>{note.name}</h2></div>
      <p class="date">{note.date}</p>
      {#each note.body as paragraph, i (i)}<p style:font-size={sizeOf(note)}>{paragraph}</p>{/each}
      {#snippet footer()}
        {#if note.link}<footer><Go href={note.link.href} name={note.link.name} /></footer>{/if}
      {/snippet}
    </DotsBox>
  </div>
  <div class="side">
    <Names title={FINDS.name} rows={finds} gap="1.25rem" ground={GROUNDS.get(FINDS)} />
    <Names title={IDEAS.name} rows={rowsOf(IDEAS)} gap="2.375rem" ground={GROUNDS.get(IDEAS)} />
  </div>
</div>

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

  .side {
    display: grid;
    grid-area: side;
    grid-template-rows: auto 1fr;
    gap: var(--gap);
  }

  /* As tall as the lists beside it, however long the note is. */
  .open {
    display: grid;
    grid-area: open;
    grid-template-rows: minmax(0, 1fr);
    contain: size;
  }

  /* The row that is open is cut out of its box: ground and words change places. */
  .scratchpad :global(a[aria-current]) {
    color: var(--shade);
  }

  .scratchpad :global(a[aria-current])::before {
    background: var(--ink);
    opacity: 1;
  }

  h2 {
    font-size: var(--size-lead);
  }

  .open p {
    margin-top: 0.75rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .open .date {
    margin-top: 0.25rem;
    color: var(--quiet);
    font-size: var(--size-small);
  }

  footer {
    display: flex;
    margin-top: 1rem;
  }
</style>
