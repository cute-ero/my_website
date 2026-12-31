// Letters and dots as small pictures, all on one sheet. The browser has to make every letter anew for
// each size, and a page on its way has thousands in all sizes, which made it stutter. So each is drawn
// once, and then only laid down smaller.
import type { Point } from './dots';
import type { Letter } from './letters';

// How wide a dot is on the sheet, in pixels. It is always laid down smaller than that.
const DOT = 32;

const lookOf = ({ text, font, color }: Letter) => `${text} ${font} ${color}`;

export class Stamps {
  #sheet: CanvasRenderingContext2D;
  #sharp: number;
  /** How wide and tall the place of one stamp is, in pixels of the sheet. */
  #cell: number;
  #columns: number;
  /** The corner of every stamp, by how it looks. */
  #corners = new Map<string, Point>();

  /** `letters` and `colors` are all that will be laid down. */
  constructor(letters: Letter[], colors: string[], sharp: number) {
    const widest = Math.max(0, ...letters.map((letter) => letter.width));
    const looks = new Set([...letters.map(lookOf), ...letters.map((letter) => letter.color), ...colors]);
    this.#sharp = sharp;
    // A letter is about twice as tall as wide, and some hang below their line.
    this.#cell = Math.ceil(Math.max(widest * 3 * sharp, DOT + 2));
    this.#columns = Math.ceil(Math.sqrt(looks.size));

    const canvas = document.createElement('canvas');
    canvas.width = this.#columns * this.#cell;
    canvas.height = this.#columns * this.#cell;
    this.#sheet = canvas.getContext('2d')!;
    this.#sheet.textRendering = 'geometricPrecision';
    letters.forEach((letter) => this.#stampOf(letter));
  }

  /** The corner of the next free place, with the pen of the sheet in its middle. */
  #take(look: string, sharp: number): Point {
    const taken = this.#corners.size;
    const corner = {
      x: (taken % this.#columns) * this.#cell,
      y: Math.floor(taken / this.#columns) * this.#cell,
    };
    this.#corners.set(look, corner);
    const half = this.#cell / 2;
    this.#sheet.setTransform(sharp, 0, 0, sharp, corner.x + half, corner.y + half);
    return corner;
  }

  #stampOf(letter: Letter): Point {
    const look = lookOf(letter);
    const known = this.#corners.get(look);
    if (known) return known;

    const corner = this.#take(look, this.#sharp);
    this.#sheet.font = letter.font;
    this.#sheet.fillStyle = letter.color;
    this.#sheet.fillText(letter.text, -letter.width / 2, letter.foot);
    return corner;
  }

  #dotOf(color: string): Point {
    const known = this.#corners.get(color);
    if (known) return known;

    const corner = this.#take(color, 1);
    this.#sheet.fillStyle = color;
    this.#sheet.beginPath();
    this.#sheet.arc(0, 0, DOT / 2, 0, Math.PI * 2);
    this.#sheet.fill();
    return corner;
  }

  /** Lays a letter down in its own size. */
  letter(paint: CanvasRenderingContext2D, letter: Letter) {
    const from = this.#stampOf(letter);
    const cell = this.#cell;
    const side = (cell / this.#sharp) * letter.size;
    const left = letter.x - side / 2;
    const top = letter.y - side / 2;
    paint.drawImage(this.#sheet.canvas, from.x, from.y, cell, cell, left, top, side, side);
  }

  /** Lays the dot of a letter down, as far as it is one. */
  dot(paint: CanvasRenderingContext2D, { x, y, size, dot }: Letter) {
    const from = this.#dotOf(dot.color);
    // One pixel more on every side, for the soft edge.
    const wide = DOT + 2;
    const inset = (this.#cell - wide) / 2;
    const side = (dot.radius * 2 * (1 - size) * wide) / DOT;
    paint.drawImage(this.#sheet.canvas, from.x + inset, from.y + inset, wide, wide, x - side / 2, y - side / 2, side, side);
  }
}
