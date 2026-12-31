<script lang="ts">
  import Board from '../diagrams/Board.svelte';
  import { splitLinks } from '../lib/links';
  import { isPhone } from '../lib/phone';
  import type { Note } from '../lib/notes';

  let { note }: { note: Note } = $props();
</script>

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
    {#if note.map?.afterParagraph === index}
      <div class="map" role="img" aria-label={note.map.about}><Board plan={isPhone.current ? note.map.phonePlan : note.map.plan} /></div>
    {/if}
  {/each}
</div>

<style>
  .body {
    display: grid;
    gap: 1.25em;
    font-size: var(--size-lead);
    line-height: 1.65;
    text-wrap: pretty;
  }

  /* One blog draws a small flow chart with line breaks. */
  p {
    white-space: pre-line;
    overflow-wrap: break-word;
  }

  /* So the first line stands level with the name beside it. */
  p:first-child {
    margin-top: -0.125rem;
  }

  p a {
    text-decoration: underline;
    text-decoration-color: var(--quiet);
    text-decoration-thickness: var(--line);
    text-underline-offset: 0.25em;
    transition: text-decoration-color var(--hover);
  }

  p a:hover {
    text-decoration-color: var(--ink);
  }

  /* The nodes stand on the edges of the sheet, so there is room for half of one on both sides. */
  .map {
    display: grid;
    height: 26rem;
    padding-inline: 4.375rem;
    margin-block: 0.5rem;
  }

  @media (width < 62rem), (height < 35rem) {
    .body {
      font-size: var(--size-read);
      line-height: 1.6;
    }

    /* The boxes stand on the sheet itself. */
    .map {
      height: auto;
      padding-inline: 0;
    }
  }

  /* A diagram has no room on the smallest screens, so there it scrolls sideways. */
  @media (max-width: 19.9rem) {
    .map {
      overflow-x: auto;
    }
  }

  /* As wide as the text. A square video has black beside it, like its own ground. */
  video {
    display: block;
    width: 100%;
    margin-bottom: 0.5rem;
    aspect-ratio: 16 / 9;
    background: #000;
    border-radius: var(--corner-md);
    corner-shape: squircle;
  }
</style>
