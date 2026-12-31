<script lang="ts">
  import { minutesOf } from '../lib/minutes';
  import type { Note } from '../lib/notes';
  import Back from './Back.svelte';
  import Body from './Body.svelte';

  let { blog }: { blog: Note } = $props();
</script>

<!-- One blog alone on its page, so its link can be sent to anyone. Its name stays beside the text. -->
<article class="blog">
  <header>
    <div class="back"><Back /></div>
    <h1>{blog.name}</h1>
    <p>{blog.line}</p>
    <p class="date">{blog.date}, {minutesOf(blog)} min</p>
  </header>
  <Body note={blog} />
</article>

<style>
  article {
    display: grid;
    grid-template-columns: 10fr 24fr;
    gap: calc(var(--cell) * 2);
    align-items: start;
    width: calc(var(--cell) * 36);
    margin-inline: auto;
    padding-block: calc(var(--cell) * 3) calc(var(--cell) * 2);
  }

  header {
    position: sticky;
    top: calc(var(--cell) * 3);
    display: grid;
    gap: 1rem;
    color: var(--quiet);
  }

  /* In the space between the nav and the name, which it does not push down. */
  .back {
    position: absolute;
    bottom: calc(100% + 0.75rem);
  }

  h1 {
    color: var(--ink);
    font-size: 1.5rem;
    line-height: 1.3;
  }

  header p {
    line-height: 1.55;
    text-wrap: pretty;
  }

  .date {
    font-size: var(--size-small);
  }

  @media (width < 62rem), (height < 35rem) {
    article {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.75rem;
      width: auto;
      max-width: 42rem;
      padding: calc(var(--top) - 0.5rem) calc(var(--gutter) + 0.25rem) 1rem;
    }

    header {
      position: static;
      gap: 0.75rem;
    }

    .back {
      position: static;
    }
  }
</style>
