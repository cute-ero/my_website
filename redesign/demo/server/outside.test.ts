import assert from 'node:assert/strict';
import { test } from 'node:test';
import { refuseOutside } from './outside.ts';

Object.assign(globalThis, { location: { href: 'https://site.test/breader/index.html', origin: 'https://site.test' } });

test('this site, and what the page made itself, can be asked', () => {
  for (const address of ['/breader/home/v1/sync', 'voices/a.webm', 'blob:https://site.test/1', 'data:text/plain,hi']) {
    assert.doesNotThrow(() => refuseOutside(address));
  }
});

test('another site is refused, however it is asked', () => {
  const address = 'https://cdn.example/model.wasm';
  for (const asked of [address, new URL(address), new Request(address), '//cdn.example/model.wasm']) {
    assert.throws(() => refuseOutside(asked), /isn’t in this demo/);
  }
});
