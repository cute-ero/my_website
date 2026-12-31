import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { clockOf, WILD_DREAM } from './song.ts';

test('a time reads like one on a clock', () => {
  assert.equal(clockOf(0), '0:00');
  assert.equal(clockOf(9.9), '0:09');
  assert.equal(clockOf(60), '1:00');
  assert.equal(clockOf(WILD_DREAM.seconds), '3:48');
});

test('the song is there, and every part of it can be seen', () => {
  assert.ok(existsSync(new URL(`../../public${WILD_DREAM.src}`, import.meta.url)));
  for (const loud of WILD_DREAM.loud) assert.ok(loud > 0 && loud <= 100);
});
