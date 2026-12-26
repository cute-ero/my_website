import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clipFor, nameOf, type Clip, type ClipIndex } from './clips.ts';

const [ONE, TWO, ALICE]: Clip[] = [[0, 0, 10, 100], [0, 10, 10, 100], [1, 0, 10, 100]];
const index: ClipIndex = {
  rate: 24_000,
  voices: ['one', 'two'],
  lines: { [nameOf('No room!')]: { one: ONE, two: TWO, alice: ALICE }, [nameOf('Alone.')]: { one: ONE } },
};

test('a sentence comes in the voice asked for', () => {
  assert.equal(clipFor(index, 'two', 'No room!'), TWO);
  assert.equal(clipFor(index, 'alice', 'No room!'), ALICE);
});

test('a voice that was not recorded is heard as the one that was', () => {
  assert.equal(clipFor(index, 'someone new', 'No room!'), ALICE);
  assert.equal(clipFor(index, 'two', 'Alone.'), ONE);
});

test('a sentence that is not in the book has no sound', () => {
  assert.equal(clipFor(index, 'one', 'Not here.'), undefined);
  assert.equal(clipFor(index, 'one', ''), undefined);
});

test('names tell near twins apart', () => {
  const names = ['No room!', 'No room', 'no room!', ' No room!', 'on room!'].map(nameOf);
  assert.equal(new Set(names).size, names.length);
});
