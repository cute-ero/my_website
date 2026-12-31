<script lang="ts">
  import { HOLE_ACROSS, HOLES, PLATE } from '../showcase/pde/part';
  import Hint from './Hint.svelte';
  import { FILE_HOLES, offBy, wrongIn } from './match';
  import { Pull } from './pull.svelte';
  import Screen from './Screen.svelte';
  import { CHECK } from './words';

  // The drawing and what the machine would cut stand side by side and look the same. The finger lays one
  // over the other, and the hole that is off is seen at once, under a glass.
  let { isHere }: { isHere: boolean } = $props();

  const { width, height, corner } = PLATE;
  const OUTLINE = `M0 0H${width - corner}L${width} ${corner}V${height}H0Z`;
  const RADIUS = HOLE_ACROSS / 2;

  const [wrong] = wrongIn(FILE_HOLES);
  const drawn = HOLES[wrong];
  const inFile = FILE_HOLES[wrong];
  const off = offBy(drawn, inFile).toFixed(0);

  // The glass, in inches of the plate, and how much bigger things are under it.
  const GLASS = 1.85;
  const BIGGER = 2.6;

  const pull = new Pull('Slide');
  // The glass comes when the two are almost on each other.
  const seen = $derived(Math.max(0, (pull.gone - 0.75) / 0.25));
</script>

<Screen {isHere} name="Steel Check" text={CHECK}>
  <button
    bind:clientWidth={pull.width}
    onclick={pull.click}
    onpointerdown={pull.down}
    onpointermove={pull.move}
    onpointerup={pull.release}
    onpointercancel={pull.release}
    aria-label="Lay the drawing over the machine file"
    aria-pressed={pull.isDone}
    style:--gone={pull.gone}
    style:--seen={seen}
  >
    <span class="file">
      <svg viewBox="0 0 {width} {height}">
        <path class="steel" d={OUTLINE} />
        {#each FILE_HOLES as { x, y }, i (i)}<circle class="hole" cx={x} cy={y} r={RADIUS} />{/each}
      </svg>
      <b>Machine file</b>
    </span>
    <span class="drawing">
      <svg viewBox="0 0 {width} {height}">
        <path d={OUTLINE} />
        {#each HOLES as { x, y }, i (i)}<circle cx={x} cy={y} r={RADIUS} />{/each}
        <path class="size" d="M0 -0.85V-0.35M{width} -0.85V-0.35M0 -0.6H{width}" />
        <g class="glass" style:transform-origin="{drawn.x}px {drawn.y}px">
          <circle class="steel" cx={drawn.x} cy={drawn.y} r={GLASS} />
          <circle class="hole" cx={drawn.x + (inFile.x - drawn.x) * BIGGER} cy={drawn.y + (inFile.y - drawn.y) * BIGGER} r={RADIUS * BIGGER} />
          <circle cx={drawn.x} cy={drawn.y} r={RADIUS * BIGGER} />
          <circle class="rim" cx={drawn.x} cy={drawn.y} r={GLASS} />
        </g>
      </svg>
      <b>Drawing</b>
    </span>
  </button>
  <p role="status" style:opacity={seen}>{#if pull.isDone}1 hole is {off}&nbsp;mm off{/if}</p>
  <div class="hint"><Hint what="Slide" isSideways /></div>
</Screen>

<style>
  button {
    container-type: size;
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    touch-action: pan-y;
  }

  /* Both are as big as they are when they lie on each other, and stand smaller side by side before it. */
  span {
    --wide: min(80cqw, (100cqh - 7rem) * 2 / 3);
    --apart: calc(1 - var(--gone));
    /* Never so close that their names touch. */
    --step: max(min(4.75rem, 25cqw), var(--wide) * 0.31);
    position: absolute;
    top: 1.75rem;
    left: 50%;
    width: var(--wide);
    aspect-ratio: 2 / 3;
    transform: translateX(calc(-50% + var(--way) * var(--step) * var(--apart))) scale(calc(1 - 0.46 * var(--apart)));
  }

  .file {
    --way: 1;
  }

  .drawing {
    --way: -1;
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    fill: none;
    stroke: var(--ink);
    stroke-width: 0.075;
    stroke-linejoin: round;
  }

  .steel {
    fill: var(--gold);
    stroke: none;
  }

  .hole {
    fill: var(--page);
    stroke: none;
  }

  .size {
    stroke-width: 0.05;
  }

  .glass {
    transform: scale(var(--seen));
  }

  .rim {
    stroke: var(--red);
    stroke-width: 0.12;
  }

  /* The names shrink with the plates, so they are written as much bigger. */
  b {
    position: absolute;
    top: calc(100% + 1.5rem);
    left: 50%;
    width: max-content;
    font-size: calc(min(var(--size-lead), 5cqw) / 0.54);
    font-weight: 600;
    line-height: 1;
    opacity: calc(1 - var(--gone) * 3);
    translate: -50%;
  }

  p {
    position: absolute;
    inset: auto 0 1.75rem;
    color: var(--red-text);
    font-size: min(var(--size-title), 7vw);
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
    pointer-events: none;
  }

  .hint {
    position: absolute;
    bottom: 12%;
    left: 50%;
    translate: -50%;
    pointer-events: none;
  }
</style>
