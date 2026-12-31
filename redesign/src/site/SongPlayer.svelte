<script lang="ts">
  import { onMount } from 'svelte';
  import { play, toggle } from '../lib/player';
  import { clockOf, type Song } from '../lib/song';
  import { endSong, startSong } from './heard.svelte';

  // A song with its loudness as the bar to jump in.
  let { song }: { song: Song } = $props();

  let player: HTMLAudioElement;
  let wave: HTMLElement;
  // Follows the player, so it is also right when the keyboard's own play key is used.
  let isPaused = $state(true);
  let time = $state(0);

  // The bar it is at. There is none before the start.
  const at = $derived(time > 0 ? Math.floor((time / song.seconds) * song.loud.length) : -1);

  function onplay() {
    isPaused = false;
    startSong(player);
  }

  // At the end of the song the browser says this too.
  function onpause() {
    isPaused = true;
    endSong(player);
  }

  function jump(seconds: number) {
    time = seconds;
    player.currentTime = seconds;
  }

  function jumpTo({ clientX }: PointerEvent) {
    const { left, width } = wave.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (clientX - left) / width));
    jump(share * song.seconds);
  }

  function onpointerdown(event: PointerEvent) {
    if (!event.isPrimary) return;
    wave.setPointerCapture(event.pointerId);
    jumpTo(event);
  }

  function onpointermove(event: PointerEvent) {
    if (wave.hasPointerCapture(event.pointerId)) jumpTo(event);
  }

  // Another project is no place to stop it, so it ends with this one.
  onMount(() => {
    const mine = player;
    return () => {
      mine.pause();
      endSong(mine);
    };
  });
</script>

<div class="song">
  <p><strong>{song.name}</strong><span class="where">made in Jello</span><span class="time">{clockOf(time || song.seconds)}</span></p>
  <button aria-label={isPaused ? `Play ${song.name}` : `Pause ${song.name}`} onclick={() => toggle(player)}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={isPaused ? 'M8.5 6v12l9.5-6z' : 'M8.5 6.5v11M15.5 6.5v11'} /></svg>
  </button>
  <!-- A finger or a mouse jumps on the bars, and the keyboard on the slider in them. -->
  <div class="wave" role="presentation" bind:this={wave} {onpointerdown} {onpointermove} onpointerup={() => play(player)}>
    <input
      class="unseen"
      type="range"
      max={song.seconds}
      step="5"
      value={time}
      aria-label="Place in {song.name}"
      aria-valuetext={clockOf(time)}
      oninput={({ currentTarget }) => jump(currentTarget.valueAsNumber)}
    />
    {#each song.loud as loud, i (i)}<i class={{ gone: i < at, at: i === at }} style:height="{loud}%"></i>{/each}
  </div>
  <!-- Nothing is loaded before the first press. -->
  <audio
    bind:this={player}
    src={song.src}
    preload="none"
    {onplay}
    {onpause}
    onended={() => jump(0)}
    ontimeupdate={() => (time = player.currentTime)}
  ></audio>
</div>

<style>
  .song {
    display: grid;
    grid-template: auto 3rem / 3rem minmax(0, 1fr);
    gap: 0.625rem 0.75rem;
    container-type: inline-size;
  }

  p {
    grid-column: 1 / -1;
    display: flex;
    gap: 0.625rem;
    color: var(--quiet);
    font-size: var(--size-small);
    white-space: nowrap;
  }

  strong {
    color: var(--ink);
    font-weight: 600;
  }

  .time {
    margin-left: auto;
  }

  button {
    display: grid;
    place-items: center;
    color: var(--page);
    background-color: var(--ink);
    border-radius: 0.9375rem;
    corner-shape: squircle;
    touch-action: manipulation;
    transition: background-color var(--hover);
  }

  /* A finger that let go would leave it on. */
  @media (hover: hover) {
    button:hover {
      background-color: color-mix(in srgb, var(--ink) 82%, var(--page));
    }
  }

  svg {
    width: 1.5rem;
    fill: currentColor;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .wave {
    display: flex;
    gap: min(0.1875rem, 0.6cqw);
    align-items: center;
    cursor: pointer;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .wave:has(:focus-visible) {
    outline: 0.125rem solid var(--ink);
    outline-offset: 0.25rem;
    border-radius: 0.25rem;
  }

  i {
    flex: 1;
    background: var(--bar);
    border-radius: 0.125rem;
    transition: background-color var(--hover);
  }

  .gone {
    background: var(--ink);
  }

  .at {
    background: var(--red);
  }

  @container (width < 19rem) {
    .where {
      display: none;
    }
  }
</style>
