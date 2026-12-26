<script lang="ts">
  // One hour of lofi hip hop, public domain: docs/design.md says where it comes from.
  const MUSIC = '/media/lofi.m4a';

  let player: HTMLAudioElement;
  // Follows the player, so the button is also right when the keyboard's own play key is used.
  let isPaused = $state(true);

  const label = $derived(isPaused ? 'Play music' : 'Stop music');

  async function toggle() {
    if (!player.paused) {
      player.pause();
      return;
    }
    // The last try could not reach the music, so the player has to start fresh.
    if (player.error) player.load();
    try {
      await player.play();
    } catch (error) {
      // Pressed again before the music came: the player has already said so itself.
      const isStopped = error instanceof DOMException && error.name === 'AbortError';
      if (!isStopped) isPaused = true;
    }
  }
</script>

<button class={{ paused: isPaused }} aria-label={label} title={label} onclick={toggle}>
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
