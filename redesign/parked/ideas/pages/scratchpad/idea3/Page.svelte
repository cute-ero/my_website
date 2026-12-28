<script lang="ts">
  import { tick } from 'svelte';
  import { prefersReducedMotion, Tween } from 'svelte/motion';
  import { NOTES } from '../../../lib/notes';
  import { easeMove } from '../../../lib/turns';
  import NoteView from '../NoteView.svelte';
  import { titleOf } from '../titleOf';
  import { fold } from './crease';

  const CORNER = 96;
  const TURN = 760;

  let picked = $state(0);
  let reading = $state(false);
  let width = $state(0);
  let height = $state(0);
  let reader: HTMLElement | undefined = $state();
  let titles: HTMLElement[] = $state([]);

  // 1: the sheet lies over the titles. 0: it is folded away. One corner always stays in sight.
  const laid = new Tween(0, { easing: easeMove });
  const crease = $derived(CORNER + laid.current * (width + height - 2 * CORNER));
  const sheet = $derived(fold(width, height, crease));

  async function turn(toReading: boolean) {
    reading = toReading;
    laid.set(Number(reading), { duration: prefersReducedMotion.current ? 0 : TURN });
    await tick();
    const next = reading ? reader : titles[picked];
    next?.focus({ preventScroll: true });
  }

  function read(event: MouseEvent, index: number) {
    event.preventDefault();
    picked = index;
    turn(true);
  }
</script>

<article class="page" data-ground="white" style:--corner="{CORNER}px" bind:clientWidth={width} bind:clientHeight={height}>
  <p class="titles display" inert={reading}>
    {#each NOTES as note, index (note.id)}
      <!-- A link, because a button cannot break over two lines. -->
      <a href="#scratchpad" bind:this={titles[index]} onclick={(event) => read(event, index)}>{titleOf(note)}</a>
      {' '}
    {/each}
  </p>

  <div class="sheet" data-ground="white" style:clip-path={sheet.front} inert={!reading}>
    {#key picked}
      <NoteView note={NOTES[picked]} bind:reader />
    {/key}
  </div>

  <button
    class={['corner', { reading }]}
    aria-label={reading ? 'All notes' : NOTES[picked].name}
    onclick={() => turn(!reading)}
  ></button>
  <div class="back" style:clip-path={sheet.back}></div>
</article>

<style>
  .page {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  .titles {
    position: absolute;
    inset: auto var(--space-12) var(--space-12);
    font-size: calc(var(--size-title) * var(--display-scale));
    line-height: 1.25;
    text-box: trim-both cap alphabetic;
    text-wrap: pretty;
  }

  .titles a {
    transition: color var(--hover);
  }

  .titles a:focus-visible {
    outline-offset: 0;
  }

  .titles a:hover {
    color: var(--accent);
  }

  /* The space after the sign does not break, so a sign always stands next to its title. */
  .titles a + a::before {
    content: '¶\a0' / '';
    color: var(--gold);
  }

  .sheet {
    position: absolute;
    inset: 0;
    padding-right: var(--corner);
  }

  .back {
    position: absolute;
    inset: 0;
    background: var(--words);
    pointer-events: none;
    transition: background-color var(--hover);
  }

  .corner:hover + .back {
    background: var(--accent);
  }

  .corner {
    position: absolute;
    top: 0;
    left: 0;
    width: var(--corner);
    height: var(--corner);
  }

  .corner.reading {
    inset: auto 0 0 auto;
  }

  .corner:focus-visible {
    outline-offset: var(--space-2);
  }
</style>
