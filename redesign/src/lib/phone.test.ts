import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const SRC = new URL('..', import.meta.url).pathname;
const QUESTION = '(width < 62rem), (height < 35rem)';

// What is only ever on a phone has no wide layout, so it may ask how big that phone is.
const PHONE_ONLY = ['play/', 'drum/', 'pad/'];

function filesOf(endings: string[]): string[] {
  const all = readdirSync(SRC, { recursive: true, encoding: 'utf8' });
  return all.filter((name) => endings.some((ending) => name.endsWith(ending)));
}

test('the phone layout starts at the same size in every file', () => {
  assert.ok(readFileSync(`${SRC}lib/phone.ts`, 'utf8').includes(`'${QUESTION}'`));
  for (const name of filesOf(['.css', '.svelte'])) {
    if (PHONE_ONLY.some((folder) => name.startsWith(folder))) continue;
    const asked = readFileSync(SRC + name, 'utf8').matchAll(/@media ([^{]*(?:width|height) <[^{]*) \{/g);
    for (const [, question] of asked) assert.equal(question, QUESTION, name);
  }
});
