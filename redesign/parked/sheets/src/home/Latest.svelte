<script lang="ts">
  import { SECTIONS } from '../lib/notes';

  const latest = SECTIONS[0].notes.slice(0, 3);
</script>

<ol>
  {#each latest as note (note.id)}
    <li><a href="#scratchpad/{SECTIONS[0].id}/{note.id}">{note.name}</a></li>
  {/each}
</ol>

<style>
  ol {
    position: absolute;
    right: var(--space-8);
    bottom: var(--space-8);
    left: var(--space-8);
    display: grid;
    gap: var(--space-3);
    list-style: none;
  }

  a {
    display: block;
    text-wrap: pretty;
    transition: color var(--hover);
  }

  a:hover {
    color: var(--accent);
  }

  /* A low window has room for two. */
  @container (max-height: 800px) {
    li:nth-child(3) {
      display: none;
    }
  }
</style>
