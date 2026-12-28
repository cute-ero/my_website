<script lang="ts">
  import { NOTES } from './content';
</script>

<ul aria-label="Scratchpad">
  {#each NOTES as note (note.name)}
    <li>
      <a href={note.href} target="_blank" rel="noreferrer">
        <span class="title display">{note.name}</span>
        <time>{note.detail}</time>
      </a>
    </li>
  {/each}
</ul>

<style>
  ul {
    max-height: 100%;
    overflow-y: auto;
    scrollbar-width: none;
  }

  a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-8);
    align-items: baseline;
    padding: 0.6em 0;
    transition: color var(--hover);
  }

  a:hover {
    color: var(--note-hover, var(--red-text));
  }

  a:focus-visible {
    outline-offset: calc(var(--ring) * -1);
  }

  .title {
    overflow: hidden;
    font-size: calc(var(--size-row) * var(--display-scale) * 0.74);
    letter-spacing: calc(var(--display-tracking) * 0.6);
    line-height: 1.2;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  time {
    font-variant-numeric: tabular-nums;
  }
</style>
