import assert from 'node:assert/strict';
import { test } from 'node:test';
import { areAwayAfter } from './away.ts';

const scroll = { top: 900, before: 900, end: 4000, isTaken: false };

test('the links go on the way down and come back on the way up', () => {
  assert.equal(areAwayAfter(false, { ...scroll, before: 800 }), true);
  assert.equal(areAwayAfter(true, { ...scroll, before: 1000 }), false);
});

test('a trembling finger changes nothing', () => {
  assert.equal(areAwayAfter(true, { ...scroll, before: 902 }), true);
  assert.equal(areAwayAfter(false, { ...scroll, before: 898 }), false);
});

test('they are always there at both ends, and past them', () => {
  for (const top of [-60, 0, 4, 3996, 4000, 4060]) assert.equal(areAwayAfter(true, { ...scroll, top, before: 2000 }), false);
});

test('they stay away while something with a bar of its own has the screen', () => {
  assert.equal(areAwayAfter(false, { ...scroll, before: 1000, isTaken: true }), true);
  assert.equal(areAwayAfter(true, { ...scroll, top: 0, isTaken: true }), false);
});
