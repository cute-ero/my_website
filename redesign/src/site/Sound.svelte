<script lang="ts">
  import { play } from '../lib/player';
  import { heard } from './heard.svelte';

  // One hour of lofi hip hop, public domain: docs/design.md says where it comes from.
  const MUSIC = '/media/lofi.m4a';

  let player: HTMLAudioElement;
  // Follows the player, so the button is also right when the keyboard's own play key is used.
  let isPaused = $state(true);

  const label = $derived(isPaused ? 'Play music' : 'Stop music');

  // It was on when a song began, so it goes on after that.
  let isWaiting = false;

  $effect(() => {
    if (heard.song) {
      isWaiting = !player.paused;
      player.pause();
    } else if (isWaiting) {
      isWaiting = false;
      play(player);
    }
  });

  function toggle() {
    if (!player.paused) {
      player.pause();
      return;
    }
    // Only one of the two is heard.
    isWaiting = false;
    heard.song?.pause();
    play(player);
  }
</script>

<button class={['named', { paused: isPaused }]} aria-label={label} onclick={toggle}>
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z" />
    <path class="waves" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    <path class="cross" d="M15.75 9.75l4.5 4.5M20.25 9.75l-4.5 4.5" />
  </svg>
</button>
<!-- Nothing is loaded before the first press. -->
<audio
  bind:this={player}
  src={MUSIC}
  preload="none"
  loop
  onplay={() => (isPaused = false)}
  onpause={() => (isPaused = true)}
></audio>

<style>
  .waves,
  .cross {
    transform-box: view-box;
    transform-origin: 13px 12px;
    transition:
      transform 300ms cubic-bezier(0.34, 1.45, 0.55, 1),
      opacity 200ms ease;
  }

  .paused .waves,
  button:not(.paused) .cross {
    transform: scale(0.4);
    opacity: 0;
  }
</style>
