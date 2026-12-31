<script lang="ts">
  import { onMount } from 'svelte';
  import { Frames } from '../lib/frames';
  import { Crowd, gridOf, seatAt, type Point } from './crowd';
  import Hint, { learn } from './Hint.svelte';
  import Screen from './Screen.svelte';
  import { GATEWAY } from './words';

  let { isHere }: { isHere: boolean } = $props();

  // Calls pour out of the finger for as long as it is down, and the gateway's own rules seat them.
  // After this many milliseconds the finger is here to stay, and may move without scrolling the page.
  const TO_STAY = 140;
  // The mark under the finger, and a dot that waits, in pixels.
  const PRESS_SIZE = 40;
  const SMALL = 4.25;
  const TURN = Math.PI * 2;

  const crowd = new Crowd(matchMedia('(prefers-reduced-motion: reduce)').matches);

  let button: HTMLButtonElement;
  let canvas: HTMLCanvasElement;
  let paint: CanvasRenderingContext2D;
  let room = { width: 0, height: 0 };
  let colors = { ink: '', red: '', faint: '' };
  let left = $state(100);
  let heldSince = 0;

  const frames = new Frames((seconds) => {
    crowd.step(seconds, room);
    if (crowd.isHeld && performance.now() - heldSince > TO_STAY) learn('Hold');
    draw();
    return !crowd.isStill;
  });

  function fit() {
    room = { width: canvas.clientWidth, height: canvas.clientHeight };
    canvas.width = room.width * devicePixelRatio;
    canvas.height = room.height * devicePixelRatio;
    paint.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    draw();
  }

  function readColors() {
    const style = getComputedStyle(canvas);
    const colorOf = (name: string) => style.getPropertyValue(`--${name}`);
    colors = { ink: colorOf('ink'), red: colorOf('red'), faint: colorOf('faint') };
    draw();
  }

  function disc({ x, y }: Point, radius: number, color: string, opacity = 1) {
    if (radius <= 0) return;
    paint.globalAlpha = opacity;
    paint.fillStyle = color;
    paint.beginPath();
    paint.arc(x, y, radius, 0, TURN);
    paint.fill();
  }

  function draw() {
    if (room.width === 0) return;
    const seat = gridOf(room).cell * 0.4;
    left = Math.round(crowd.left * 100);
    paint.clearRect(0, 0, room.width, room.height);
    disc(crowd.finger, PRESS_SIZE * crowd.press, colors.faint);
    // The crowd may stand behind the seats, and never on them.
    for (const dot of crowd.dots) {
      if (!dot.isSeated) disc(dot, SMALL * dot.size, colors.ink);
    }
    crowd.seats.forEach((size, i) => disc(seatAt(i, room), seat * size, colors.faint));
    for (const dot of crowd.dots) {
      if (!dot.isSeated) continue;
      const radius = (SMALL + (seat - SMALL) * dot.heat) * dot.size;
      disc(dot, radius, colors.ink);
      disc(dot, radius, colors.red, dot.heat);
    }
    paint.globalAlpha = 1;
  }

  function placeOf(event: PointerEvent): Point {
    const { left, top } = canvas.getBoundingClientRect();
    return { x: event.clientX - left, y: event.clientY - top };
  }

  function start(at: Point) {
    heldSince = performance.now();
    crowd.hold(at);
    frames.start();
  }

  function onpointerdown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    button.setPointerCapture(event.pointerId);
    start(placeOf(event));
  }

  function onpointermove(event: PointerEvent) {
    if (crowd.isHeld && event.isPrimary) crowd.move(placeOf(event));
  }

  function release() {
    crowd.letGo();
  }

  const isKey = (event: KeyboardEvent) => event.key === ' ' || event.key === 'Enter';

  function onkeydown(event: KeyboardEvent) {
    if (!isKey(event)) return;
    event.preventDefault();
    if (!event.repeat) start({ x: room.width / 2, y: room.height * 0.75 });
  }

  // A finger that swipes goes on scrolling the page, and one that rests here keeps the page still.
  function keepStill(event: TouchEvent) {
    if (crowd.isHeld && event.cancelable && performance.now() - heldSince > TO_STAY) event.preventDefault();
  }

  onMount(() => {
    paint = canvas.getContext('2d')!;
    const size = new ResizeObserver(fit);
    size.observe(canvas);
    const theme = new MutationObserver(readColors);
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    readColors();
    button.addEventListener('touchmove', keepStill, { passive: false });
    return () => {
      frames.stop();
      size.disconnect();
      theme.disconnect();
    };
  });
</script>

<Screen {isHere} name="LLM Gateway" text={GATEWAY}>
  <button
    bind:this={button}
    aria-label="Send calls"
    {onpointerdown}
    {onpointermove}
    onpointerup={release}
    onpointercancel={release}
    onblur={release}
    oncontextmenu={(event) => event.preventDefault()}
    {onkeydown}
    onkeyup={(event) => isKey(event) && release()}
  >
    <span class="row"><span>Limit left</span><strong>{left}%</strong></span>
    <span class="limit"><i style:scale="{left / 100} 1"></i></span>
    <canvas bind:this={canvas}></canvas>
  </button>
  <div class="hint"><Hint what="Hold" /></div>
</Screen>

<style>
  button {
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr);
    gap: 0.75rem;
    width: 100%;
    height: 100%;
    padding: 0;
    touch-action: pan-y;
  }

  .row {
    display: flex;
    justify-content: space-between;
    padding-inline: var(--side);
    font-weight: 500;
  }

  strong {
    font-weight: 700;
  }

  .limit {
    height: 1.25rem;
    background: var(--shade);
  }

  .limit i {
    display: block;
    height: 100%;
    background: var(--gold);
    transform-origin: left;
  }

  canvas {
    display: block;
    width: 100%;
    height: 100%;
    min-height: 0;
  }

  .hint {
    position: absolute;
    top: 66%;
    left: 50%;
    translate: -50%;
    pointer-events: none;
  }
</style>
