import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addressOf, isSamePage, PARTS, readPlace } from './place.ts';

test('an address names a part of the site and a thing in it', () => {
  assert.deepEqual(readPlace('#home/jello'), { part: 'home', item: 'jello' });
  assert.deepEqual(readPlace('#showcase'), { part: 'showcase', item: undefined });
  assert.deepEqual(readPlace('/#showcase/pde'), { part: 'showcase', item: 'pde' });
});

test('an empty or unknown address opens home', () => {
  assert.equal(readPlace('').part, 'home');
  assert.equal(readPlace('#nope/at/all').part, 'home');
  assert.equal(readPlace('#experience').part, 'home');
  assert.equal(readPlace('#projects').part, 'home');
  assert.equal(readPlace('#showcase/').item, undefined);
});

test('the scratchpad has the addresses of the live site', () => {
  assert.deepEqual(readPlace('/scratchpad'), { part: 'scratchpad', item: undefined, blog: undefined });
  assert.deepEqual(readPlace('/scratchpad/'), readPlace('/scratchpad'));
  assert.equal(readPlace('/scratchpad#heisenbug').item, 'heisenbug');
  assert.equal(readPlace('/scratchpad/homelabbing-journey-begins').blog, 'homelabbing-journey-begins');
  assert.equal(readPlace('/scratchpad/homelabbing-journey-begins/').blog, 'homelabbing-journey-begins');
});

test('the address of every part leads to it', () => {
  for (const part of PARTS) assert.equal(readPlace(addressOf(part)).part, part);
});

test('every blog is a page of its own, and a note is not', () => {
  const isSame = (one: string, other: string) => isSamePage(readPlace(one), readPlace(other));
  assert.equal(isSame('/scratchpad', '/scratchpad#heisenbug'), true);
  assert.equal(isSame('/scratchpad', '/scratchpad/one'), false);
  assert.equal(isSame('/scratchpad/one', '/scratchpad/two'), false);
  assert.equal(isSame('/#home', '/#home/jello'), true);
});
