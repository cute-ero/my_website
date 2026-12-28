<script lang="ts">
  import { clock, LOUDNESS, SONG } from './jellybean';
  import PlayMark from './PlayMark.svelte';

  // `playing` tells the page to put the arm of the record player down.
  let { playing = $bindable(false) }: { playing?: boolean } = $props();

  let audio: HTMLAudioElement;
  let paused = $state(true);
  let time = $state(0);

  const done = $derived((time / SONG.seconds) * LOUDNESS.length);

  $effect(() => {
    playing = !paused;
    return () => (playing = false);
  });

  function toggle() {
    if (audio.paused) void audio.play();
    else audio.pause();
  }
</script>

<audio src={SONG.src} preload="metadata" bind:this={audio} bind:paused bind:currentTime={time}></audio>

<div class="player">
  <button aria-label={paused ? `Play ${SONG.name}` : `Pause ${SONG.name}`} onclick={toggle}>
    <PlayMark playing={!paused} />
  </button>
  <div class="wave">
    {#each LOUDNESS as loudness, index (index)}
      <span class={{ done: index < done }} style:height="{loudness}%"></span>
    {/each}
    <input
      type="range"
      min="0"
      max={SONG.seconds}
      step="1"
      bind:value={time}
      aria-label="Place in the song"
      aria-valuetext={clock(time)}
    />
  </div>
  <time>{clock(time)}</time>
</div>

<style>
  .player {
    position: absolute;
    right: 6.6%;
    bottom: 1%;
    left: 6.6%;
    display: grid;
    grid-template-columns: 52px minmax(0, 1fr) 5ch;
    align-items: center;
    gap: var(--space-4);
    height: 20%;
  }

  button {
    display: grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: 26px;
    corner-shape: round;
    background: var(--ink);
    color: var(--white);
    transition: background-color var(--hover);
  }

  button:hover {
    background: var(--red-text);
  }

  /* The loudness of the song, measured from the recording. */
  .wave {
    position: relative;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 100%;
    max-height: 76px;
  }

  .wave span {
    flex: 1;
    min-height: 3px;
    border-radius: 2px;
    corner-shape: round;
    background: var(--ink);
  }

  .wave .done {
    background: var(--red);
  }

  /* A real slider lies over the wave, unseen, so it works by mouse and by keyboard. */
  input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    cursor: pointer;
  }

  .wave:has(input:focus-visible) {
    outline: var(--ring) solid var(--ink);
    outline-offset: var(--space-1);
    border-radius: var(--corner-sm);
  }

  time {
    font-variant-numeric: tabular-nums;
    text-align: right;
  }
</style>
