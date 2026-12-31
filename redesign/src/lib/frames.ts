// The longest step the sums take at once, however late a frame comes.
const LONGEST = 0.05;

/** Plays something frame by frame, from `start` until `step` says that it is over. */
export class Frames {
  #frame = 0;
  #last = 0;
  #step: (seconds: number) => boolean;

  constructor(step: (seconds: number) => boolean) {
    this.#step = step;
  }

  start() {
    if (this.#frame) return;
    this.#last = performance.now();
    this.#frame = requestAnimationFrame(this.#draw);
  }

  stop() {
    cancelAnimationFrame(this.#frame);
    this.#frame = 0;
  }

  #draw = (now: number) => {
    const seconds = Math.max(0, Math.min(LONGEST, (now - this.#last) / 1000));
    this.#last = now;
    const isGoing = this.#step(seconds);
    this.#frame = isGoing ? requestAnimationFrame(this.#draw) : 0;
  };
}
