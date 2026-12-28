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

test('a blog has a turn of its own, from anywhere', () => {
  assert.equal(between('/scratchpad', '/scratchpad/one'), 'blog');
  assert.equal(between('/scratchpad/one', '/scratchpad#heisenbug'), 'blog');
  assert.equal(between('/scratchpad/one', '/scratchpad/two'), 'blog');
  assert.equal(between('/#home', '/scratchpad/one'), 'blog');
  assert.equal(between('/scratchpad/one', '/#showcase'), 'blog');
});

test('nothing turns while the page stays the same', () => {
  assert.equal(between('/#home', '/#home/jello'), undefined);
  assert.equal(between('/#showcase', '/#showcase/pde'), undefined);
  assert.equal(between('/scratchpad', '/scratchpad#heisenbug'), undefined);
  assert.equal(between('/scratchpad/one', '/scratchpad/one'), undefined);
});
