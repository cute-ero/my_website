<script lang="ts">
  import { splitLinks } from './links';
  import type { Note } from './notes';

  let { note }: { note: Note } = $props();
</script>

<!-- The full text of one writeup. The parent gives it a scroll area at least 60ch wide, which is
     also a size container, so the video always fits in it whole. -->
<div class="body">
  {#if note.video}
    <!-- svelte-ignore a11y_media_has_caption -->
    <video src={note.video.src} poster={note.video.poster} aria-label={note.video.caption} controls preload="none"
    ></video>
  {/if}

  {#each note.body as paragraph, index (index)}
    <p>
      {#each splitLinks(paragraph) as piece, at (at)}
        {#if piece.href}
          <a href={piece.href} target="_blank" rel="noreferrer">{piece.text}</a>
        {:else}{piece.text}{/if}
      {/each}
    </p>
    {#if note.image && note.image.afterParagraph === index}
      <a class="picture" href={note.image.src} target="_blank" rel="noreferrer" aria-label={note.image.caption}>
        <img src={note.image.src} alt={note.image.alt} width={note.image.width} height={note.image.height} />
      </a>
    {/if}
  {/each}
</div>

<style>
  /* About 60 to 70 letters on a line in every font of the review bar. */
  .body {
    display: grid;
    gap: 1.1em;
    max-width: 60ch;
    font-size: var(--size-read);
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* One writeup draws a small flow chart with line breaks. */
  p {
    white-space: pre-line;
    overflow-wrap: break-word;
  }

  /* So the first line stands level with a title beside it. */
  p:first-child {
    text-box: trim-start cap alphabetic;
  }

  p a {
    text-decoration: underline;
    text-decoration-color: var(--quiet);
    text-decoration-thickness: var(--ring);
    text-underline-offset: 0.2em;
    transition: color var(--hover);
  }

  p a:hover {
    color: var(--accent);
  }

  /* The room is kept before the picture has loaded, so the text never jumps. */
  img,
  video {
    display: block;
    height: auto;
    border-radius: var(--corner-md);
  }

  img {
    width: 100%;
  }

  video {
    width: min(22em, 100cqh);
    aspect-ratio: 1;
    background: var(--ink);
  }
</style>
