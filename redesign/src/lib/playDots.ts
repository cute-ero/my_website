import { pairUp, sceneAt, TIME, type Point } from './dots';
import type { Letter, Rule, Scene } from './letters';

function drawLetter(paint: CanvasRenderingContext2D, { text, x, y, foot, width, font, color, size, dot }: Letter) {
  if (size > 0) {
    paint.save();
    paint.globalAlpha = Math.min(1, size * 1.3);
    paint.translate(x, y);
    paint.scale(size, size);
    paint.font = font;
    paint.fillStyle = color;
    paint.fillText(text, -width / 2, foot);
    paint.restore();
  }
  if (size < 1) {
    paint.fillStyle = dot.color;
    paint.beginPath();
    paint.arc(x, y, dot.radius * (1 - size), 0, Math.PI * 2);
    paint.fill();
  }
}

function drawRule(paint: CanvasRenderingContext2D, { right, bottom, width, height, color }: Rule) {
  paint.fillStyle = color;
  // Whole pixels, as the browser draws it on the page.
  paint.fillRect(right - width, Math.round(bottom) - height, width, height);
}

/** Lays the canvas over `box`, as sharp as the screen and on whole pixels, so nothing on it blurs. */
function fit(canvas: HTMLCanvasElement, box: DOMRect): CanvasRenderingContext2D {
  const sharp = devicePixelRatio;
  const x = box.left - Math.floor(box.left);
  const y = box.top - Math.floor(box.top);
  const width = Math.ceil(box.width + x);
  const height = Math.ceil(box.height + y);
  canvas.style.cssText = `left: ${-x}px; top: ${-y}px; width: ${width}px; height: ${height}px`;
  canvas.width = width * sharp;
  canvas.height = height * sharp;

  const paint = canvas.getContext('2d')!;
  paint.setTransform(sharp, 0, 0, sharp, x * sharp, y * sharp);
  // Letters may stand between two pixels, as they do on the page.
  paint.textRendering = 'geometricPrecision';
  return paint;
}

/** Plays the change on the canvas in a box, then calls `onEnd`. Stopped early, it gives what is on screen then. */
export function playDots(canvas: HTMLCanvasElement, before: Scene, after: Scene, press: Point, onEnd: () => void) {
  const paint = fit(canvas, canvas.parentElement!.getBoundingClientRect());
  const style = getComputedStyle(canvas);
  const colors = ['--red', '--gold'].map((name) => style.getPropertyValue(name));
  const trips = pairUp(before.letters, after.letters, press, colors);
  const start = performance.now();
  let scene = before;
  let frame = 0;

  function draw() {
    const at = performance.now() - start;
    if (at >= TIME) {
      onEnd();
      return;
    }
    scene = sceneAt(trips, before.rules, after.rules, at);
    paint.clearRect(-1, -1, canvas.width, canvas.height);
    scene.rules.forEach((rule) => drawRule(paint, rule));
    scene.letters.forEach((letter) => drawLetter(paint, letter));
    frame = requestAnimationFrame(draw);
  }

  draw();
  return function stop(): Scene {
    cancelAnimationFrame(frame);
    return scene;
  };
}
