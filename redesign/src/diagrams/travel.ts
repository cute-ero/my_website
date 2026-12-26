import type { Step } from './plans';

// How long a step travels, and how long it rests before the next.
export interface Pace {
  travel: number;
  rest: number;
}

export const TOLD: Pace = { travel: 850, rest: 750 };
export const LIVE: Pace = { travel: 480, rest: 40 };

// How long a line stays before something else that really happens may change it.
export const TIME_TO_READ = 3000;

// Where a list of steps is after some time: the step, how far its things have gone (0 to 1), and
// whether it is all over.
export function placeIn(steps: Step[], { travel, rest }: Pace, passed: number) {
  const index = Math.min(steps.length - 1, Math.floor(passed / (travel + rest)));
  const inStep = Math.min(1, (passed - index * (travel + rest)) / travel);
  const isDone = index === steps.length - 1 && inStep === 1;
  return { step: steps[index], share: inStep * inStep * (3 - 2 * inStep), isDone };
}
