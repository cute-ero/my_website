import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SECTIONS } from '../lib/notes.ts';
import { groundOf } from './grounds.ts';

test('every section has a color', () => {
  for (const section of SECTIONS) assert.match(groundOf(section) ?? '', /^on-(gold|red|ink)$/, section.name);
});
