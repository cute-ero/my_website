import assert from 'node:assert/strict';
import { test } from 'node:test';
import { zoomFor } from './zoom.ts';

test('the sizes the pages are drawn for keep their size', () => {
  assert.equal(zoomFor(1280, 720), 1);
  assert.equal(zoomFor(1440, 900), 1);
  assert.equal(zoomFor(1600, 900), 1);
});

test('a small window shrinks the page by its tighter side', () => {
  assert.equal(zoomFor(960, 900), 0.75);
  assert.equal(zoomFor(1600, 360), 0.5);
});

test('a big monitor grows the page until one side is full', () => {
  assert.equal(zoomFor(1920, 1080), 1.2);
  assert.equal(zoomFor(3200, 1080), 1.2);
});
