<script lang="ts">
  import NoteBody from '../lib/NoteBody.svelte';
  import { SECTIONS } from '../lib/notes';
  import { pick } from '../lib/place';
  import type { Place } from '../lib/place';
  import { arrive, leave } from '../lib/turns';

  let { place }: { place?: Place } = $props();

  const section = $derived(pick(SECTIONS, place?.item));
  const note = $derived(pick(section.notes, place?.view));
</script>

{#key note}
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="reader" role="region" aria-label={note.name} tabindex="0" in:arrive={{ wait: 160 }} out:leave>
    <article>
      <header>
        <h1 class="display">{note.name}</h1>
        {#if note.line}<p class="line">{note.line}</p>{/if}
        <p class="date">{note.date}{#if note.minutes}, {note.minutes} min{/if}</p>
      </header>
      <NoteBody {note} />
      {#if note.link}
        <a href={note.link.href} target="_blank" rel="noreferrer">{note.link.name}</a>
      {/if}
    </article>
  </div>
{/key}

<style>
  .reader {
    position: absolute;
    inset: 0;
    container-type: size;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-color: var(--quiet) transparent;
    scrollbar-width: thin;
  }

  .reader:focus-visible {
    outline-offset: calc(var(--space-3) * -1);
  }

  article {
    display: grid;
    justify-items: start;
    gap: var(--space-8);
    max-width: calc(66ch + 2 * var(--pad));
    padding: var(--pad);
  }

  h1 {
    font-size: calc(40px * var(--display-scale));
    line-height: 1.15;
    text-box: trim-start cap alphabetic;
    text-wrap: balance;
  }

  .line {
    margin-top: var(--space-4);
    color: var(--accent);
    font-size: var(--size-read);
    text-wrap: pretty;
  }

  .date {
    margin-top: var(--space-3);
    color: var(--quiet);
  }

  article > a {
    border-bottom: var(--ring) solid var(--words);
    transition: border-color var(--hover), color var(--hover);
  }

  article > a:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
</style>
