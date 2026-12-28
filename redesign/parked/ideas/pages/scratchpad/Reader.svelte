<script lang="ts">
  import NoteBody from '../../lib/NoteBody.svelte';
  import type { Note } from '../../lib/notes';

  let { note, node = $bindable() }: { note: Note; node?: HTMLElement } = $props();
</script>

<!-- The text of a note in its own scroll box. `node` lets a page move the focus here, so the
     arrow keys scroll the text right away. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="reader" role="region" aria-label={note.name} tabindex="0" bind:this={node}>
  <NoteBody {note} />
</div>

<style>
  .reader {
    --side: var(--space-6);
    width: calc(60ch + 2 * var(--side));
    height: 100%;
    padding: var(--space-12) var(--side);
    container-type: size;
    overflow-y: auto;
    overscroll-behavior: contain;
    font-size: var(--size-read);
    scrollbar-color: var(--quiet) transparent;
    scrollbar-width: thin;
  }

  .reader:focus-visible {
    outline-offset: calc(var(--space-2) * -1);
  }
</style>
