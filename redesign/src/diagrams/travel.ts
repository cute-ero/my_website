import { gapOf, lengthOf, pointOn, stopsOf, type Line, type Plan, type Point, type Size, type Step } from './plans';

// How fast things go. Every trip between two boxes takes a while, and longer when it is far. Then
// the box it reached is lit, and only after that it goes on.
export interface Pace {
  start: number;
  perRem: number;
  light: number;
}

export const TOLD: Pace = { start: 550, perRem: 85, light: 600 };
export const LIVE: Pace = { start: 250, perRem: 45, light: 300 };

// How long a line stays before something else that really happens may change it.
export const TIME_TO_READ = 3000;

// One stop: when the thing leaves for it, when it gets there, and when its light goes out. The box
// a trip starts from is a stop with no way to it.
interface Stop {
  id: string;
  way?: Line;
  leaves: number;
  arrives: number;
  ends: number;
}

interface TimedStep {
  step: Step;
  ends: number;
  stops: Stop[];
}

function stopsAlong(plan: Plan, way: string, from: number, isNew: boolean, pace: Pace, size: Size): Stop[] {
  const [first, ...rest] = stopsOf(plan, way);
  const stops: Stop[] = [];
  let now = from;
  if (isNew) {
    stops.push({ id: first, leaves: now, arrives: now, ends: now + pace.light });
    now += pace.light;
  }
  let last = first;
  for (const id of rest) {
    const gap = gapOf(plan, [last, id], size);
    const arrives = now + pace.start + pace.perRem * lengthOf(gap, size);
    stops.push({ id, way: gap, leaves: now, arrives, ends: arrives + pace.light });
    now = arrives + pace.light;
    last = id;
  }
  return stops;
}

/** When everything in these steps happens, in milliseconds from their start. */
export function timesOf(plan: Plan, steps: Step[], pace: Pace, size: Size): TimedStep[] {
  const timed: TimedStep[] = [];
  let now = 0;
  let reached: string[] = [];
  for (const step of steps) {
    const stops = step.send.flatMap((way) => {
      const isNew = !reached.includes(way.split('>')[0]);
      return stopsAlong(plan, way, now, isNew, pace, size);
    });
    now = Math.max(now, ...stops.map((stop) => stop.ends));
    reached = step.send.map((way) => way.split('>')[1]);
    timed.push({ step, stops, ends: now });
  }
  return timed;
}

const isIn = (passed: number, from: number, to: number) => passed >= from && passed < to;
const eased = (share: number) => share * share * (3 - 2 * share);

/** What there is to see after some time: the step, what is on its way, and the boxes that are lit. */
export function placeIn(timed: TimedStep[], passed: number) {
  const last = timed[timed.length - 1];
  const { step, stops } = timed.find(({ ends }) => passed < ends) ?? last;
  const dots: Point[] = [];
  for (const { way, leaves, arrives } of stops) {
    if (way && isIn(passed, leaves, arrives)) dots.push(pointOn(way, eased((passed - leaves) / (arrives - leaves))));
  }
  const lit = stops.filter(({ arrives, ends }) => isIn(passed, arrives, ends)).map(({ id }) => id);
  return { step, dots, lit, isDone: passed >= last.ends };
}
