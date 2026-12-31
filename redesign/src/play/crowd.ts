import { newPool, shareLeft, TICK, tickPool } from '../showcase/pde/traffic.ts';

// The calls a finger sends, as dots. The real rules of the gateway say who gets a seat and when, and
// here every dot has a place it is pulled to, like by a spring: around the finger while it waits, and
// then its seat. So a change of mind never makes one jump.
export interface Point {
  x: number;
  y: number;
}

export interface Room {
  width: number;
  height: number;
}

interface Dot extends Point {
  id: number;
  speedX: number;
  speedY: number;
  // Its place in the crowd or its seat, counted from 0.
  place: number;
  isSeated: boolean;
  isDone: boolean;
  // From 0 to 1: how much of its size it has, and how far it has turned from ink to red.
  size: number;
  heat: number;
}

const EVERY = 1 / 36;
const MOST_WAITING = 140;

const PULL = 165;
const SLOW = 2 * Math.sqrt(PULL) * 0.72;

// How fast sizes and colors follow, per second.
const FOLLOW = 14;

// Between two dots of the crowd, and the room it leaves for the finger, counted in dots.
const APART = 9;
const UNDER_FINGER = 21;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

// Seats have the top of the room, in rows of about ten.
const IN_A_ROW = 10;
const ROWS = 5;
const SEATS_SHARE = 0.5;
// Around them, so that a dot that lands a little too far is still seen whole.
const EDGE = 10;

/** How wide one seat with its gap is, and how many stand in a row. */
export function gridOf({ width, height }: Room) {
  const wide = width - 2 * EDGE;
  const cell = Math.min(wide / IN_A_ROW, (height * SEATS_SHARE) / ROWS);
  return { cell, columns: Math.floor(wide / cell + 0.001) };
}

/** The middle of a seat. */
export function seatAt(index: number, room: Room): Point {
  const { cell, columns } = gridOf(room);
  const left = (room.width - columns * cell) / 2;
  return { x: left + ((index % columns) + 0.5) * cell, y: EDGE + (Math.floor(index / columns) + 0.5) * cell };
}

/** Where a dot of the crowd stands, seen from the finger. They fill a circle evenly, as seeds do. */
export function crowdAt(index: number, isHeld: boolean): Point {
  const far = APART * Math.sqrt(index + (isHeld ? UNDER_FINGER : 0.5));
  return { x: Math.cos(index * GOLDEN) * far, y: Math.sin(index * GOLDEN) * far };
}

/** The lowest place that nobody has. */
export function firstFree(taken: Set<number>): number {
  let place = 0;
  while (taken.has(place)) place += 1;
  return place;
}

const follow = (value: number, goal: number) => value + (goal - value) * Math.min(1, FOLLOW * TICK);

export class Crowd {
  dots: Dot[] = [];
  // How much of its size each seat has. One that a cut took away shrinks.
  seats: number[] = [];
  finger: Point = { x: 0, y: 0 };
  // The mark under the finger, from 0 to 1.
  press = 0;
  isHeld = false;

  #pool = newPool('openai');
  #now = 0;
  #owed = 0;
  #untilNext = 0;
  #sent = 0;
  #isCalm: boolean;

  constructor(isCalm = false) {
    this.#isCalm = isCalm;
    this.seats = Array.from({ length: this.#pool.seats }, () => 1);
  }

  get left() {
    return shareLeft(this.#pool);
  }

  get waiting() {
    return this.#pool.waiting.length;
  }

  get taken() {
    return this.#pool.running.length;
  }

  get done() {
    return this.#pool.done;
  }

  /** Whether nothing on it moves any more. */
  get isStill() {
    const areSeatsStill = this.seats.length === this.#pool.seats && this.seats.every((size) => size > 0.99);
    return !this.isHeld && this.dots.length === 0 && this.left === 1 && this.press < 0.01 && areSeatsStill;
  }

  /** The finger is down. The first call is there at once, and the mark under the finger too. */
  hold(at: Point) {
    this.finger = at;
    this.isHeld = true;
    this.press = Math.max(this.press, 0.5);
    this.#untilNext = EVERY;
    this.#send();
  }

  move(at: Point) {
    this.finger = at;
  }

  letGo() {
    this.isHeld = false;
  }

  /** Goes on by some time, always in the same small ticks, so a slow phone changes nothing. */
  step(seconds: number, room: Room) {
    this.#owed += seconds;
    while (this.#owed >= TICK) {
      this.#owed -= TICK;
      this.#tick(room);
    }
  }

  #send() {
    if (this.waiting >= MOST_WAITING) return;
    const id = this.#sent;
    this.#sent += 1;
    this.#pool.waiting.push(id);
    const taken = new Set(this.dots.filter((dot) => !dot.isSeated).map((dot) => dot.place));
    this.dots.push({ ...this.finger, id, speedX: 0, speedY: 0, place: firstFree(taken), isSeated: false, isDone: false, size: 0.6, heat: 0 });
  }

  #tick(room: Room) {
    this.#now += TICK;
    if (this.isHeld) this.#untilNext -= TICK;
    if (this.isHeld && this.#untilNext <= 0) {
      this.#untilNext += EVERY;
      this.#send();
    }
    tickPool(this.#pool, this.#now);
    this.#seat();
    this.press = follow(this.press, Number(this.isHeld));
    this.#sizeSeats();
    for (const dot of this.dots) this.#pull(dot, room);
    this.dots = this.dots.filter((dot) => !dot.isDone || dot.size > 0.03);
  }

  // Tells the dots what the gateway decided.
  #seat() {
    const running = new Set(this.#pool.running.map((call) => call.id));
    const waiting = new Set(this.#pool.waiting);
    for (const dot of this.dots) {
      if (dot.isSeated && !running.has(dot.id)) dot.isDone = true;
    }
    const taken = new Set(this.dots.filter((dot) => dot.isSeated && !dot.isDone).map((dot) => dot.place));
    for (const dot of this.dots) {
      if (dot.isSeated || waiting.has(dot.id)) continue;
      dot.isSeated = true;
      dot.place = firstFree(taken);
      taken.add(dot.place);
    }
  }

  #sizeSeats() {
    const many = this.#pool.seats;
    while (this.seats.length < many) this.seats.push(0);
    this.seats = this.seats.map((size, i) => follow(size, Number(i < many)));
    while (this.seats.length > many && this.seats.at(-1)! < 0.02) this.seats.pop();
  }

  #goalOf(dot: Dot, room: Room): Point {
    if (dot.isSeated) return seatAt(dot.place, room);
    const { x, y } = crowdAt(dot.place, this.isHeld);
    return { x: this.finger.x + x, y: this.finger.y + y };
  }

  #pull(dot: Dot, room: Room) {
    const goal = this.#goalOf(dot, room);
    dot.size = follow(dot.size, Number(!dot.isDone));
    dot.heat = follow(dot.heat, Number(dot.isSeated));
    if (this.#isCalm) {
      dot.x = goal.x;
      dot.y = goal.y;
      return;
    }
    dot.speedX += ((goal.x - dot.x) * PULL - dot.speedX * SLOW) * TICK;
    dot.speedY += ((goal.y - dot.y) * PULL - dot.speedY * SLOW) * TICK;
    dot.x += dot.speedX * TICK;
    dot.y += dot.speedY * TICK;
  }
}
