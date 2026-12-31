<script lang="ts">
  import type { Note } from '../lib/notes';

  let { note }: { note: Note } = $props();

  // The fewer words a note has, the bigger they are, so its box is never half empty. A button takes
  // the room of some words.
  function sizeOf({ body, link }: Note): string {
    const length = body.join(' ').length + (link ? 60 : 0);
    if (length < 110) return 'var(--size-few)';
    if (length < 190) return 'var(--size-title)';
    if (length < 300) return 'var(--size-lead)';
    return 'var(--size-text)';
  }
</script>

<div class="heading"><h2>{note.name}</h2></div>
<p class="date">{note.date}</p>
{#each note.body as paragraph, i (i)}<p style:font-size={sizeOf(note)}>{paragraph}</p>{/each}

<style>
  h2 {
    font-size: var(--size-lead);
  }

  p {
    --size-few: 1.75rem;
    margin-top: 0.75rem;
    line-height: 1.5;
    text-wrap: pretty;
  }

  .date {
    margin-top: 0.25rem;
    color: var(--quiet);
    font-size: var(--size-small);
  }

  @media (width < 62rem), (height < 35rem) {
    p {
      --size-few: var(--size-title);
    }
  }
</style>
