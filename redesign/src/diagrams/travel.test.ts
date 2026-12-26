import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Step } from './plans.ts';
import { placeIn } from './travel.ts';

const PACE = { travel: 100, rest: 50 };
const steps: Step[] = [{ send: ['a>b'] }, { send: ['b>c'] }];

test('a step travels, rests, and gives way to the next', () => {
  assert.deepEqual(placeIn(steps, PACE, 0), { step: steps[0], share: 0, isDone: false });
  assert.deepEqual(placeIn(steps, PACE, 50), { step: steps[0], share: 0.5, isDone: false });
  assert.deepEqual(placeIn(steps, PACE, 120), { step: steps[0], share: 1, isDone: false });
  assert.equal(placeIn(steps, PACE, 150).step, steps[1]);
});

test('it is over when the last step has arrived, however late it is asked', () => {
  assert.equal(placeIn(steps, PACE, 249).isDone, false);
  assert.equal(placeIn(steps, PACE, 250).isDone, true);
  assert.equal(placeIn(steps, PACE, 90_000).isDone, true);
});
