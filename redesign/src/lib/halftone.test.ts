import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TIME } from './dots.ts';
import { COLOR_TIME, grainsOf, radiusAt } from './halftone.ts';

const STEP = 10;
const PRESS = { x: 100, y: 0 };
const GRAINS = grainsOf(100, 60, PRESS, STEP);

test('the old color covers the whole box at first', () => {
  for (const grain of GRAINS) assert.ok(radiusAt(grain, 0, STEP) >= STEP * 0.707, `${grain.x} ${grain.y}`);
  assert.ok(Math.max(...GRAINS.map((grain) => grain.x)) >= 100 - STEP / 2);
  assert.ok(Math.max(...GRAINS.map((grain) => grain.y)) >= 60 - STEP / 2);
});

test('nothing of it is left before the words have landed', () => {
  assert.ok(COLOR_TIME < TIME);
  for (const grain of GRAINS) assert.equal(radiusAt(grain, COLOR_TIME, STEP), 0);
});

test('it leaves from the pressed place', () => {
  const sorted = GRAINS.toSorted((a, b) => a.late - b.late);
  assert.equal(sorted[0].late, 0);
  assert.ok(Math.abs(sorted[0].x - PRESS.x) <= STEP / 2);
  assert.ok(sorted.at(-1)!.x < STEP);
});

test('a dot only gets smaller', () => {
  const sizes = [0, 100, 200, 300, 400].map((at) => radiusAt(GRAINS[0], at, STEP));
  assert.deepEqual(sizes, sizes.toSorted((a, b) => b - a));
});
