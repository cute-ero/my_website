<script lang="ts">
  import PlayMark from './PlayMark.svelte';

  let { src, poster, alt }: { src: string; poster: string; alt: string } = $props();

  let video: HTMLVideoElement;
  let paused = $state(true);

  function toggle() {
    if (video.paused) void video.play();
    else video.pause();
  }
</script>

<!-- A recording of the product. The whole picture is the button, and it shows its mark
     only while it is not playing. -->
<!-- svelte-ignore a11y_media_has_caption -->
<video {src} {poster} preload="metadata" playsinline aria-label={alt} bind:this={video} bind:paused></video>
<button class={{ playing: !paused }} aria-label={paused ? 'Play' : 'Pause'} onclick={toggle}>
  <span data-ground="gold"><PlayMark playing={!paused} /></span>
</button>

<style>
  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  button {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    width: 100%;
  }

  span {
    display: grid;
    place-items: center;
    width: 60px;
    height: 60px;
    border-radius: 30px;
    corner-shape: round;
    transition: background-color var(--hover);
  }

  button:hover span {
    background: var(--white);
  }

  .playing span {
    visibility: hidden;
  }

  button:focus-visible {
    outline-color: var(--gold);
    outline-offset: -6px;
  }
</style>
