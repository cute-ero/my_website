// One turn of a mouse wheel or one swipe on a trackpad is a push. It arrives as many small moves, and
// a swipe goes on for a second after the fingers are gone.

// So long without a move, and the push is over.
const PAUSE = 140;

// So long after its start a swipe can still be growing.
const GROWING = 450;

// After that, so many moves in a row that get bigger are a new swipe. One alone can be chance.
const BIGGER_IN_A_ROW = 3;

// A finger that only rests on a trackpad moves less than this many pixels.
const ENOUGH = 8;

export class Pushes {
  #start = 0;
  #time = -Infinity;
  #move = 0;
  #sum = 0;
  #bigger = 0;
  #isUsed = false;

  /** Takes the next move, and tells which way to go: 1 is down, -1 is up. A push leads somewhere only
      once, so the rest of it is 0. */
  read(move: number, time: number): number {
    this.#follow(move, time);
    if (this.#isUsed || Math.abs(this.#sum) < ENOUGH) return 0;
    this.#isUsed = true;
    return Math.sign(this.#sum);
  }

  /** Takes the next move of a push that something else is using. */
  leave(move: number, time: number) {
    this.#follow(move, time);
    this.#isUsed = true;
  }

  #follow(move: number, time: number) {
    const isBigger = Math.abs(move) > Math.abs(this.#move);
    this.#bigger = isBigger ? this.#bigger + 1 : 0;
    if (this.#isNew(move, time)) {
      this.#start = time;
      this.#sum = 0;
      this.#bigger = 0;
      this.#isUsed = false;
    }
    this.#sum += move;
    this.#move = move;
    this.#time = time;
  }

  #isNew(move: number, time: number): boolean {
    if (time - this.#time > PAUSE) return true;
    if (move * this.#move < 0) return true;
    return time - this.#start > GROWING && this.#bigger >= BIGGER_IN_A_ROW;
  }
}

/** Whether something under the pointer scrolls by itself: a list in a box, or a page of the app. */
export function scrollsInside(from: Element, way: number): boolean {
  const page = from.ownerDocument.documentElement;
  for (let box: Element | null = from; box && box !== page; box = box.parentElement) {
    const { overflowY, overscrollBehaviorY } = getComputedStyle(box);
    const room = box.scrollHeight - box.clientHeight;
    if (room < 1 || !['auto', 'scroll'].includes(overflowY)) continue;
    // Such a box keeps every push, at its end too.
    if (overscrollBehaviorY !== 'auto') return true;
    const left = way > 0 ? room - box.scrollTop : box.scrollTop;
    if (left > 1) return true;
  }
  return false;
}

// The page and the app in its window share one, as a push can start over one and end over the other.
const pushes = new Pushes();

// How far one line is, for a wheel that counts in lines.
const LINE = 40;

/** Calls `go` once for every push in `view`, the page or a frame in it, instead of scrolling there. */
export function followPushes(view: Window, go: (way: number) => void): () => void {
  function onwheel(event: WheelEvent) {
    const isSideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const isZoom = event.ctrlKey;
    if (event.defaultPrevented || isSideways || isZoom) return;

    const isInLines = event.deltaMode === event.DOM_DELTA_LINE;
    const move = isInLines ? event.deltaY * LINE : event.deltaY;
    if (scrollsInside(event.target as Element, Math.sign(move))) {
      pushes.leave(move, performance.now());
      return;
    }

    event.preventDefault();
    const way = pushes.read(move, performance.now());
    if (way) go(way);
  }

  view.addEventListener('wheel', onwheel, { passive: false });
  return () => view.removeEventListener('wheel', onwheel);
}
