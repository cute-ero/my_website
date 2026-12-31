import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NOTES } from '../../lib/notes.ts';
import { titleOf } from './titleOf.ts';

test('a title can only break between its sentences', () => {
  const gemini = NOTES.find((note) => note.name.startsWith('I Lost'));
  assert.ok(gemini);
  assert.equal(titleOf(gemini), 'I Lost to\u00a0Gemini. Fuck\u00a0You.');
});

test('every title keeps its words', () => {
  for (const note of NOTES) assert.equal(titleOf(note).replaceAll('\u00a0', ' '), note.name);
});
