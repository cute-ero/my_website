import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pick, readFont, readPlace } from './place.ts';

test('an address names a page, a thing on it and a view of that thing', () => {
  assert.deepEqual(readPlace('#projects/breader/voices'), { page: 'projects', item: 'breader', view: 'voices' });
  assert.equal(readPlace('#experience/pde').item, 'pde');
  assert.equal(readPlace('#scratchpad').item, undefined);
});

test('an empty or unknown address opens home', () => {
  assert.equal(readPlace('').page, 'home');
  assert.equal(readPlace('#nope/at/all').page, 'home');
});

test('an unknown font falls back to the first one', () => {
  assert.equal(readFont('?font=serif'), 'serif');
  assert.equal(readFont('?font=comic'), 'cover');
  assert.equal(readFont(''), 'cover');
});

test('an unknown thing falls back to the first one', () => {
  const things = [{ id: 'a' }, { id: 'b' }];
  assert.equal(pick(things, 'b').id, 'b');
  assert.equal(pick(things, 'zzz').id, 'a');
  assert.equal(pick(things, undefined).id, 'a');
});
