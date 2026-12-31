import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Plan } from './plans.ts';
import { placeIn, timesOf } from './travel.ts';

// Three boxes in a row on a sheet 100 rem wide, with 10 rem between their middles.
const PLAN: Plan = {
  nodes: [
    { id: 'a', name: 'A', x: 10, rows: [50] },
    { id: 'b', name: 'B', x: 20, rows: [50] },
    { id: 'c', name: 'C', x: 30, rows: [50] },
  ],
  wires: [['a', 'c']],
  runs: [],
};
const SIZE = { width: 100, height: 100 };
const PACE = { start: 100, perRem: 0, light: 50 };

test('a box is lit when it is reached, and only then the next trip starts', () => {
  const timed = timesOf(PLAN, [{ send: ['a>c'] }], PACE, SIZE);
  assert.deepEqual(placeIn(timed, 0).lit, ['a'], 'it starts here');
  const at = (passed: number) => ({ dots: placeIn(timed, passed).dots.length, lit: placeIn(timed, passed).lit });
  assert.deepEqual(at(100), { dots: 1, lit: [] });
  assert.deepEqual(at(160), { dots: 0, lit: ['b'] });
  assert.deepEqual(at(250), { dots: 1, lit: [] });
  assert.deepEqual(at(310), { dots: 0, lit: ['c'] });
  assert.equal(placeIn(timed, 349).isDone, false);
  assert.equal(placeIn(timed, 350).isDone, true);
});

test('a box that is only passed by is never lit', () => {
  const nodes = PLAN.nodes.map((node) => ({ ...node, isPassedBy: node.id === 'b' }));
  const timed = timesOf({ ...PLAN, nodes }, [{ send: ['a>c'] }], PACE, SIZE);
  for (let passed = 0; passed < 250; passed += 10) assert.ok(!placeIn(timed, passed).lit.includes('b'));
});

test('going on from where the last step ended lights that box once', () => {
  const [, second] = timesOf(PLAN, [{ send: ['a>b'] }, { send: ['b>c'] }], PACE, SIZE);
  assert.deepEqual(second.stops.map((stop) => stop.id), ['c']);
  const [, apart] = timesOf(PLAN, [{ send: ['a>b'] }, { send: ['a>b'] }], PACE, SIZE);
  assert.deepEqual(apart.stops.map((stop) => stop.id), ['a', 'b']);
});

test('a dot goes from the edge of one box to the edge of the next, longer when it is far', () => {
  const timed = timesOf(PLAN, [{ send: ['b>c'] }], { ...PACE, perRem: 100 }, SIZE);
  const [, way] = timed[0].stops;
  assert.deepEqual(way.way, [[24.375, 50], [25.625, 50]]);
  assert.equal(way.arrives - way.leaves, 100 + 125);
});

test('a last step with nothing on its way is over at once', () => {
  const timed = timesOf(PLAN, [{ send: ['b>c'] }, { send: [], shows: 'done' }], PACE, SIZE);
  const { step, isDone } = placeIn(timed, 90_000);
  assert.deepEqual([step.shows, isDone], ['done', true]);
});
