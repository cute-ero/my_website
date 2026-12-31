import { pairUp, sceneAt, TIME, type Point } from './dots';
import { COLOR_TIME, grainsOf, radiusAt, type Grain } from './halftone';
import type { Letter, Rule, Scene } from './letters';
import { Stamps } from './stamps';

function drawLetter(paint: CanvasRenderingContext2D, { text, x, y, foot, width, font, color }: Letter) {
  paint.font = font;
  paint.fillStyle = color;
  paint.fillText(text, x - width / 2, y + foot);
}

/** A letter on its way: small, or partly a dot. */
function drawSmall(paint: CanvasRenderingContext2D, letter: Letter, stamps: Stamps) {
  if (letter.size > 0) {
    paint.globalAlpha = Math.min(1, letter.size * 1.3);
    stamps.letter(paint, letter);
    paint.globalAlpha = 1;
  }
  stamps.dot(paint, letter);
}

function drawRule(paint: CanvasRenderingContext2D, { right, bottom, width, height, color }: Rule) {
  paint.fillStyle = color;
  // Whole pixels, as the browser draws it on the page.
  paint.fillRect(right - width, Math.round(bottom) - height, width, height);
}

// How far apart the dots are that the old color of a box breaks into, counted in letters of 1rem.
const GRAIN = 0.9;

function drawGround(paint: CanvasRenderingContext2D, color: string, grains: Grain[], step: number, at: number) {
  paint.fillStyle = color;
  paint.beginPath();
  for (const grain of grains) {
    const radius = radiusAt(grain, at, step);
    paint.moveTo(grain.x + radius, grain.y);
    paint.arc(grain.x, grain.y, radius, 0, Math.PI * 2);
  }
  paint.fill();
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

/** Plays the change on the canvas in a box, in `time` milliseconds, then calls `onEnd`. Stopped early,
    it gives what is on screen then. */
export function playDots(
  canvas: HTMLCanvasElement,
  before: Scene,
  after: Scene,
  press: Point,
  onEnd: () => void,
  time = TIME,
) {
  // A box that is changing its height gets a canvas for the taller of the two.
  canvas.style.height = '0';
  const { left, top, width, height } = canvas.parentElement!.getBoundingClientRect();
  const box = new DOMRect(left, top, width, Math.max(height, canvas.parentElement!.scrollHeight));
  const paint = fit(canvas, box);
  const style = getComputedStyle(canvas);
  const colors = ['--dot-one', '--dot-two'].map((name) => style.getPropertyValue(name));
  const trips = pairUp(before.letters, after.letters, press, colors);
  const step = parseFloat(getComputedStyle(document.documentElement).fontSize) * GRAIN;
  const isRecolored = before.ground !== after.ground;
  const grains = isRecolored ? grainsOf(box.width, box.height, press, step) : [];
  const stamps = new Stamps([...before.letters, ...after.letters], colors, devicePixelRatio);
  const start = performance.now();
  let scene = before;
  let frame = 0;

  function draw() {
    const at = ((performance.now() - start) / time) * TIME;
    if (at >= TIME) {
      onEnd();
      return;
    }
    scene = sceneAt(trips, before, after, at);
    paint.clearRect(-1, -1, canvas.width + 2, canvas.height + 2);
    if (at < COLOR_TIME) drawGround(paint, before.ground, grains, step, at);
    scene.rules.forEach((rule) => drawRule(paint, rule));
    for (const letter of scene.letters) {
      if (letter.size === 1) drawLetter(paint, letter);
      else drawSmall(paint, letter, stamps);
    }
    frame = requestAnimationFrame(draw);
  }

  draw();
  return function stop(): Scene {
    cancelAnimationFrame(frame);
    return scene;
  };
}
