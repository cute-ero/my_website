<script lang="ts">
  import { SECTIONS } from '../lib/notes';
  import { pick } from '../lib/place';
  import type { Place } from '../lib/place';
  import { arrive, leave } from '../lib/turns';

  let { place }: { place?: Place } = $props();

  const section = $derived(pick(SECTIONS, place?.item));
  const open = $derived(pick(section.notes, place?.view));
</script>

{#key section}
  <ol in:arrive={{ wait: 160 }} out:leave>
    {#each section.notes as note (note.id)}
      <li>
        <a href="#scratchpad/{section.id}/{note.id}" aria-current={note === open}>
          {note.name}
          <span>{note.date}</span>
        </a>
      </li>
    {/each}
  </ol>
{/key}

<style>
  ol {
    position: absolute;
    inset: 0;
    display: grid;
    align-content: start;
    gap: var(--space-1);
    padding: var(--space-4);
    overflow-y: auto;
    overscroll-behavior: contain;
    list-style: none;
    scrollbar-color: var(--quiet) transparent;
    scrollbar-width: thin;
  }

  a {
    display: grid;
    gap: var(--space-1);
    padding: var(--space-3) var(--space-4);
    border-radius: var(--corner-md);
    line-height: 1.35;
    text-wrap: pretty;
    transition: background-color var(--hover), color var(--hover);
  }

  a:hover {
    color: var(--accent);
  }

  a[aria-current='true'] {
    background: var(--soft);
  }

  a:focus-visible {
    outline-offset: calc(var(--ring) * -1);
  }

  span {
    color: var(--quiet);
    font-size: var(--size-small);
  }
</style>
