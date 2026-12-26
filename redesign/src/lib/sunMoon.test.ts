import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ease, shape } from './sunMoon.ts';

test('the sun and the moon are the same number of curves, so one can turn into the other', () => {
  const curves = (d: string) => d.split('C').length - 1;
  for (const share of [0, 0.3, 1]) {
    assert.equal(curves(shape(share)), 5);
    assert.doesNotMatch(shape(share), /NaN|undefined/);
  }
  assert.notEqual(shape(0), shape(1));
});

test('the change starts at the start and ends at the end', () => {
  assert.equal(ease(0), 0);
  assert.equal(ease(0.5), 0.5);
  assert.equal(ease(1), 1);
});
