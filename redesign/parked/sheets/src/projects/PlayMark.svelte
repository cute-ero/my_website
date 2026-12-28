<script lang="ts">
  let { playing }: { playing: boolean } = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true">
  {#if playing}
    <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" />
  {:else}
    <path d="M8 4.6 19 12 8 19.4z" />
  {/if}
</svg>

<style>
  svg {
    width: 24px;
    height: 24px;
    fill: currentColor;
    stroke: currentColor;
    stroke-width: 1.4;
    stroke-linejoin: round;
  }
</style>
