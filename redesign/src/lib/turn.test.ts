import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readPlace } from './place.ts';
import { isTurn } from './turn.ts';

const between = (from: string, to: string) => isTurn(readPlace(from), readPlace(to));

test('home and the showcase turn into each other', () => {
  assert.equal(between('#home', '#showcase'), true);
  assert.equal(between('#home/breader', '#showcase'), true);
  assert.equal(between('#showcase', '#home'), true);
});

test('nothing else turns', () => {
  assert.equal(between('#home', '#home/jello'), false);
  assert.equal(between('#showcase', '#showcase'), false);
  assert.equal(between('#scratchpad', '#home'), false);
  assert.equal(between('#showcase', '#scratchpad'), false);
});
