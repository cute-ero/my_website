<script lang="ts">
  import { TABLE } from './pieces';
  import type { Screen } from './pieces';
  import Video from './Video.svelte';

  let { screens }: { screens: Screen[] } = $props();

  function place({ x, y, wide, tall, corner }: Screen) {
    return [
      `left: ${(x / TABLE.wide) * 100}%`,
      `top: ${(y / TABLE.tall) * 100}%`,
      `width: ${(wide / TABLE.wide) * 100}%`,
      `height: ${(tall / TABLE.tall) * 100}%`,
      `border-radius: ${(corner / TABLE.wide) * 100}cqw`,
    ].join('; ');
  }
</script>

{#each screens as screen (screen.src)}
  <div class="screen" style={place(screen)}>
    {#if screen.poster}
      <Video src={screen.src} poster={screen.poster} alt={screen.alt} />
    {:else}
      <img src={screen.src} alt={screen.alt} />
    {/if}
  </div>
{/each}

<style>
  .screen {
    position: absolute;
    overflow: hidden;
    corner-shape: round;
    background: var(--ink);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
</style>
