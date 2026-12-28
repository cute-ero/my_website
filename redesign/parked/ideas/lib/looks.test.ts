import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIRST_LOOK, readLook, readPage, writeLook } from './looks.ts';
import type { Look } from './looks.ts';

test('an empty address opens the first look', () => {
  assert.deepEqual(readLook(''), FIRST_LOOK);
});

test('a look survives a trip through the address', () => {
  const look: Look = { home: 3, experience: 2, projects: 1, scratchpad: 3, font: 'serif' };
  assert.deepEqual(readLook(writeLook(look)), look);
});

test('unknown values fall back to the first look', () => {
  assert.deepEqual(readLook('?home=0&experience=4&projects=x&scratchpad=1.5&font=comic'), FIRST_LOOK);
});

test('unknown pages open home', () => {
  assert.equal(readPage('#projects'), 'projects');
  assert.equal(readPage('#nope'), 'home');
  assert.equal(readPage(''), 'home');
});
