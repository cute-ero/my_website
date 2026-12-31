<script lang="ts">
  import type { Note } from '../../lib/notes';
  import { titleOf } from './titleOf';

  let { note }: { note: Note } = $props();
</script>

<h1 class="display">{titleOf(note)}</h1>
<p>{note.date}, {note.minutes} min</p>

<style>
  h1 {
    font-size: calc(var(--size-title) * var(--display-scale));
    line-height: 1.08;
    text-box: trim-both cap alphabetic;
    overflow-wrap: break-word;
    text-wrap: balance;
  }

  p {
    margin-top: var(--space-6);
    color: var(--accent);
  }
</style>
