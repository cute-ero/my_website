import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitLinks } from './links.ts';

test('a paragraph without links stays whole', () => {
  assert.deepEqual(splitLinks('Just words.'), [{ text: 'Just words.' }]);
});

test('links are cut out in order', () => {
  assert.deepEqual(splitLinks('See [one](https://a.dev), then [two](https://b.dev)'), [
    { text: 'See ' },
    { text: 'one', href: 'https://a.dev' },
    { text: ', then ' },
    { text: 'two', href: 'https://b.dev' },
  ]);
});

test('addresses that are not web links stay as plain text', () => {
  assert.deepEqual(splitLinks('[bad](javascript:alert)'), [{ text: '[bad](javascript:alert)' }]);
});
