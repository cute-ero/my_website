<script lang="ts">
  import { tick } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { NOTES } from '../../../lib/notes';
  import { arrive, easeMove, leave } from '../../../lib/turns';
  import NoteView from '../NoteView.svelte';
  import { titleOf } from '../titleOf';
  import { clipOf, PIECES } from './tears';

  let open: number | undefined = $state();
  let width = $state(0);
  let reader: HTMLElement | undefined = $state();
  let pieces: HTMLElement[] = $state([]);

  async function read(index: number) {
    open = index;
    await tick();
    reader?.focus({ preventScroll: true });
  }

  async function putBack() {
    if (open === undefined) return;
    const last = pieces[open];
    open = undefined;
    await tick();
    last.focus({ preventScroll: true });
  }

  // When the card has landed on this page, it tears.
  function tear(_node: Element) {
    if (prefersReducedMotion.current) return { duration: 0 };
    return {
      delay: 480,
      duration: 560,
      easing: easeMove,
      css: (t: number) => `transform: translate(calc(var(--x) * ${t}), calc(var(--y) * ${t}))`,
    };
  }
</script>

<article class="page" bind:clientWidth={width}>
  {#if open !== undefined}
    <div class="note" in:arrive={{ wait: 320 }} out:leave>
      <NoteView note={NOTES[open]} low bind:reader />
    </div>
  {/if}

  <div class={['sheet', { small: open !== undefined }]} data-ground="gold" style:--page={width}>
    <div class="pieces">
      {#each PIECES as { shape, title, apart }, index (index)}
        <button
          class={['piece', { lit: index === open }]}
          data-ground="white"
          inert={open !== undefined}
          style:clip-path={clipOf(shape)}
          style:--across={apart[0]}
          style:--down={apart[1]}
          bind:this={pieces[index]}
          in:tear|global
          onclick={() => read(index)}
        >
          <span
            class="display"
            style:left="{title.left}%"
            style:top="{title.top}%"
            style:width="{title.width}%">{titleOf(NOTES[index])}</span
          >
        </button>
      {/each}
    </div>
    {#if open !== undefined}
      <button class="back" aria-label="All notes" onclick={putBack}></button>
    {/if}
  </div>
</article>

<style>
  .page {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .note {
    position: absolute;
    inset: 0;
  }

  /* The torn sheet. Small, it is the picture from home again and the way back. */
  .sheet {
    --small: 224;
    --gap: 5px;
    position: absolute;
    inset: 0;
    overflow: hidden;
    transform-origin: top left;
    transition: var(--move) var(--ease-move);
    transition-property: transform, border-radius;
  }

  .sheet:has(.back:hover) {
    background: var(--words);
  }

  .small {
    --gap: 18px;
    border-radius: calc(var(--corner-md) * var(--page) / var(--small));
    transform: translate(var(--space-12), var(--space-12)) scale(calc(var(--small) / var(--page)));
  }

  .pieces {
    height: 100%;
    transition: transform var(--move) var(--ease-move);
  }

  /* Leaves a gold rim around the pieces, like the field around the card. */
  .small .pieces {
    transform: scale(0.87);
  }

  .piece {
    --x: calc(var(--across) * var(--gap));
    --y: calc(var(--down) * var(--gap));
    position: absolute;
    inset: 0;
    transform: translate(var(--x), var(--y));
    transition:
      transform var(--move) var(--ease-move),
      background-color var(--hover),
      color var(--hover);
  }

  .piece:hover {
    color: var(--accent);
  }

  .lit {
    background: var(--accent);
  }

  .piece span {
    position: absolute;
    font-size: calc(var(--size-row) * var(--display-scale));
    line-height: 1.16;
    text-wrap: balance;
    transition: opacity var(--hover);
  }

  .small span {
    opacity: 0;
  }

  .piece:focus-visible {
    outline: none;
  }

  .piece:focus-visible span {
    outline: var(--ring) solid currentColor;
    outline-offset: var(--space-2);
    border-radius: var(--corner-sm);
  }

  .back {
    position: absolute;
    inset: 0;
  }

  /* The sheet is drawn small here, so its ring has to be drawn large. */
  .back:focus-visible {
    outline-width: calc(var(--ring) * var(--page) / var(--small));
    outline-offset: calc(var(--ring) * -3 * var(--page) / var(--small));
  }
</style>
