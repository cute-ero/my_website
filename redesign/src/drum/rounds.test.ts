import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rollOn, shorterWay, stepRound } from './rounds.ts';

test('the facts go round at both ends', () => {
  assert.equal(stepRound(0, 1, 5), 1);
  assert.equal(stepRound(3, -1, 5), 2);
  assert.equal(stepRound(4, 1, 5), 0);
  assert.equal(stepRound(0, -1, 5), 4);
});

test('the wheel takes the shorter way round', () => {
  assert.equal(shorterWay(2, 4, 9), 2);
  assert.equal(shorterWay(4, 2, 9), -2);
  assert.equal(shorterWay(0, 8, 9), -1);
  assert.equal(shorterWay(8, 0, 9), 1);
});

test('it still does after many rounds, and between two names', () => {
  assert.equal(shorterWay(27, 1, 9), 1);
  assert.equal(shorterWay(-10, 0, 9), 1);
  assert.equal(shorterWay(8.5, 0, 9), 0.5);
});

test('it is never more than half a round', () => {
  for (let from = -20; from <= 20; from += 0.5) {
    for (let to = 0; to < 9; to++) assert.ok(Math.abs(shorterWay(from, to, 9)) <= 4.5, `${from} to ${to}`);
  }
});

test('a wheel rolls on the way it was thrown, and no more than three names', () => {
  assert.equal(rollOn(0, 0), 0);
  assert.equal(rollOn(0.0125, 10), 2);
  assert.equal(rollOn(-0.0125, 10), -2);
  assert.equal(rollOn(1, 10), 3);
  assert.equal(rollOn(-1, 10), -3);
});

test('a finger that held it still does not throw it', () => {
  assert.equal(rollOn(1, 200), 0);
});
