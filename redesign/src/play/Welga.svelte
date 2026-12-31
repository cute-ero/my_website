<script lang="ts">
  import { PARTS } from '../showcase/pde/page';
  import Hint from './Hint.svelte';
  import { Pull } from './pull.svelte';
  import Screen from './Screen.svelte';
  import { placeOf, shareOf } from './sheet';
  import { WELGA } from './words';

  let { isHere }: { isHere: boolean } = $props();

  // The finger pulls the crowded drawing apart, and pushes it together again.
  const GROUNDS = ['gold', 'ink', 'red', 'gold', 'ink', 'red'];
  const pull = new Pull('Swipe');

  const parts = $derived(
    PARTS.map((part, i) => {
      const share = shareOf(i, pull.gone);
      return { ...part, share, place: placeOf(i, share) };
    }),
  );
</script>

<Screen {isHere} name="Welga" text={WELGA} id="showcase/pde">
  <button
    bind:clientWidth={pull.width}
    onclick={pull.click}
    onpointerdown={pull.down}
    onpointermove={pull.move}
    onpointerup={pull.release}
    onpointercancel={pull.release}
    aria-label="Split the drawing"
    aria-pressed={pull.isDone}
  >
    {#each parts as { name, size, lines, holes, share, place }, i (name)}
      <span class={GROUNDS[i]} style:--share="{share * 100}%" style:left="{place.left}%" style:top="{place.top}%" style:width="{place.width}%" style:height="{place.height}%">
        <i style:opacity={share}></i>
        <svg viewBox="0 0 {size[0]} {size[1]}">
          <path d={lines} />
          {#each holes as [x, y], hole (hole)}<circle cx={x} cy={y} r="1.6" />{/each}
        </svg>
      </span>
    {/each}
  </button>
  <div class="hint"><Hint what="Swipe" isSideways /></div>
</Screen>

<style>
  button {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    /* Up and down scrolls the page, and sideways is for the drawing. */
    touch-action: pan-y;
  }

  span {
    position: absolute;
    display: grid;
    padding: 0.125rem;
  }

  .gold {
    --ground: var(--gold);
    --on: var(--on-gold);
  }

  .ink {
    --ground: var(--ground-ink);
    --on: var(--on-ink);
  }

  .red {
    --ground: var(--red);
    --on: var(--on-red);
  }

  i {
    position: absolute;
    inset: 0.125rem;
    background: var(--ground);
    border-radius: var(--corner-lg);
    corner-shape: squircle;
  }

  svg {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 0;
    padding: calc(var(--share) * 0.13);
    fill: none;
    stroke: color-mix(in srgb, var(--on) var(--share), var(--ink));
    stroke-width: 1.75;
    stroke-linejoin: round;
  }

  svg * {
    vector-effect: non-scaling-stroke;
  }

  .hint {
    position: absolute;
    right: 1.25rem;
    bottom: 1.25rem;
  }
</style>
