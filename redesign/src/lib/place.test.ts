import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readPlace } from './place.ts';

test('an address names a part of the site and a thing in it', () => {
  assert.deepEqual(readPlace('#home/jello'), { part: 'home', item: 'jello' });
  assert.deepEqual(readPlace('#showcase'), { part: 'showcase', item: undefined });
  assert.deepEqual(readPlace('#scratchpad'), { part: 'scratchpad', item: undefined });
});

test('an empty or unknown address opens home', () => {
  assert.equal(readPlace('').part, 'home');
  assert.equal(readPlace('#nope/at/all').part, 'home');
  assert.equal(readPlace('#experience').part, 'home');
  assert.equal(readPlace('#projects').part, 'home');
  assert.equal(readPlace('#showcase/').item, undefined);
});
