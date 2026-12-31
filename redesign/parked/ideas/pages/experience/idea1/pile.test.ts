import assert from 'node:assert/strict';
import test from 'node:test';
import { MONTH_COUNT, SLABS } from './pile';

function levelOf(id: string) {
  return SLABS.find((slab) => slab.place.id === id)?.level;
}

test('school is the ground and everything else lies on it', () => {
  assert.equal(levelOf('school'), 0);
  assert.equal(levelOf('blinkadz'), 1);
  assert.equal(levelOf('anchorate'), 1);
});

test('jobs that overlap never share a level', () => {
  const tower = ['anchorate', 'pde', 'freelance', 'anthology'].map(levelOf);
  assert.deepEqual(tower, [1, 2, 3, 4]);
});

test('the picture runs from August 2022 to December 2026', () => {
  assert.equal(MONTH_COUNT, 53);
});
