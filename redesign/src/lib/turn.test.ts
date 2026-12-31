import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readPlace } from './place.ts';
import { turnOf } from './turn.ts';

const between = (from: string, to: string) => turnOf(readPlace(from), readPlace(to));

test('every page turns into every other one', () => {
  assert.equal(between('/#home', '/#showcase'), 'home showcase');
  assert.equal(between('/#home/breader', '/#showcase/pde'), 'home showcase');
  assert.equal(between('/#showcase', '/#home'), 'showcase home');
  assert.equal(between('/#home', '/scratchpad'), 'home scratchpad');
  assert.equal(between('/scratchpad#heisenbug', '/#showcase'), 'scratchpad showcase');
});

test('a blog opens and closes with dots, from anywhere', () => {
  assert.equal(between('/scratchpad', '/scratchpad/one'), 'dots');
  assert.equal(between('/scratchpad/one', '/scratchpad#heisenbug'), 'dots');
  assert.equal(between('/scratchpad/one', '/scratchpad/two'), 'dots');
  assert.equal(between('/#home', '/scratchpad/one'), 'dots');
  assert.equal(between('/scratchpad/one', '/#showcase'), 'dots');
});

test('nothing turns while the page stays the same', () => {
  assert.equal(between('/#home', '/#home/jello'), undefined);
  assert.equal(between('/#showcase', '/#showcase/pde'), undefined);
  assert.equal(between('/scratchpad', '/scratchpad#heisenbug'), undefined);
  assert.equal(between('/scratchpad/one', '/scratchpad/one'), undefined);
});
