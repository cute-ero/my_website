import { cubicInOut } from 'svelte/easing';

// The color of a page that breaks into even dots when a blog opens, and comes together when it closes, as the
// boxes of the wide site do (pageDots.css). There it is a mask. Over a whole phone screen Safari needs longer
// to paint that mask than the change takes, so here the dots are drawn on a canvas.

// The shares and sizes of pageDots.css. Times are in milliseconds, sizes in rem.
const TIME = 480;
const LATE = 160;
const STEP = 0.9;
const WHOLE = 0.68;

function drawGrains(paint: CanvasRenderingContext2D, step: number, radius: number) {
  paint.clearRect(0, 0, innerWidth, innerHeight);
  if (radius <= 0) return;
  paint.beginPath();
  for (let y = step / 2; y < innerHeight + step; y += step) {
    for (let x = step / 2; x < innerWidth + step; x += step) {
      paint.moveTo(x + radius, y);
      paint.arc(x, y, radius, 0, Math.PI * 2);
    }
  }
  paint.fill();
}

/** Plays under the letters that `playPageDots` just set off. `ground` is the color, like 'on-gold'. */
export function playGrains(ground: string, isOpening: boolean) {
  const layer = document.querySelector('.page-dots');
  // There is none for people who ask for less motion.
  if (!layer) return;

  const canvas = document.createElement('canvas');
  canvas.className = `grains ${ground}`;
  layer.prepend(canvas);
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  const paint = canvas.getContext('2d')!;
  paint.scale(devicePixelRatio, devicePixelRatio);
  paint.fillStyle = getComputedStyle(canvas).color;

  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const start = performance.now() + (isOpening ? 0 : LATE);

  function draw() {
    const share = cubicInOut(Math.min(1, Math.max(0, (performance.now() - start) / TIME)));
    const size = isOpening ? 1 - share : share;
    drawGrains(paint, STEP * rem, WHOLE * rem * size);
    // The layer goes away when the letters are there.
    if (canvas.isConnected) requestAnimationFrame(draw);
  }
  draw();
}
