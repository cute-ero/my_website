import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CNC_PLAN } from '../../diagrams/cncPlan.ts';
import { checksOf, HOLES, PLATE, WRONG, type Look } from './part.ts';

const resultsOf = (look: Look) => checksOf(look).map((check) => check.result);

test('the sizes on the drawing are the ones it is drawn with', () => {
  const [first, , low] = HOLES;
  assert.deepEqual([first.y, low.y - first.y, PLATE.height - low.y], [3, 6, 3]);
  assert.equal(HOLES[WRONG].y, 9);
});

test('nothing passes before it is compared', () => {
  for (const look of ['plain', 'read', 'scan'] as const) assert.deepEqual(resultsOf(look), ['', '', '', '']);
});

test('one thing is off at a time', () => {
  assert.deepEqual(resultsOf('good'), ['Pass', 'Pass', 'Pass', 'Pass']);
  assert.deepEqual(resultsOf('wrong'), ['Pass', 'Fail', 'Pass', 'Pass']);
  assert.deepEqual(resultsOf('hard'), ['Pass', 'Pass', 'Review', 'Pass']);
});

test('every run on the plan ends with something to see on the sheet', () => {
  for (const { name, steps } of CNC_PLAN.runs) {
    const last = steps.findLast((step) => step.shows)?.shows as Look;
    assert.ok(resultsOf(last).every(Boolean), name);
  }
});
