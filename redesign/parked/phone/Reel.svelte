<script lang="ts">
  import { prefersReducedMotion } from 'svelte/motion';

  // The real thing, from edge to edge. A film plays only while it is on the screen.
  interface Shot {
    src: string;
    poster?: string;
    // What is around the picture, in its own color.
    ground: string;
    // How much bigger than the width of the phone it is drawn, for a picture of a wide screen.
    grow?: number;
  }

  let { shot, name, isHere }: { shot: Shot; name: string; isHere: boolean } = $props();

  let film = $state<HTMLVideoElement>();

  $effect(() => {
    if (!film) return;
    if (isHere && !prefersReducedMotion.current) film.play().catch(() => {});
    else film.pause();
  });
</script>

<div class="reel" style:background={shot.ground}>
  {#if shot.poster}
    <video
      bind:this={film}
      src={shot.src}
      poster={shot.poster}
      class={{ wide: shot.grow }}
      style:--grow={shot.grow}
      aria-label={name}
      preload="none"
      muted
      loop
      playsinline
    ></video>
  {:else}
    <img src={shot.src} alt={name} loading="lazy" />
  {/if}
</div>

<style>
  .reel {
    position: relative;
    height: 100%;
    overflow: hidden;
  }

  video,
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 0;
  }

  /* The line that is read out loud stands a little under the middle. */
  video {
    object-position: 50% 45%;
  }

  .wide {
    position: absolute;
    top: 50%;
    left: 50%;
    width: calc(100% * var(--grow));
    height: auto;
    translate: -50% -50%;
  }
</style>
