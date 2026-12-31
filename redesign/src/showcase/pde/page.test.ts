import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PARTS, placeAlone, type Place } from './page.ts';

const isApart = (a: Place, b: Place) =>
  a.left + a.width <= b.left || b.left + b.width <= a.left || a.top + a.height <= b.top || b.top + b.height <= a.top;

const isOnPage = ({ left, top, width, height }: Place) => left >= 0 && top >= 0 && left + width <= 100.001 && top + height <= 100.001;

test('no box around a part touches another, on the page and after it', () => {
  for (const places of [PARTS.map((part) => part.place), PARTS.map((_, i) => placeAlone(i))]) {
    for (const [i, place] of places.entries()) {
      assert.ok(isOnPage(place), PARTS[i].name);
      for (const other of places.slice(i + 1)) assert.ok(isApart(place, other), PARTS[i].name);
    }
  }
});

test('all of a part is inside its own box', () => {
  for (const { name, size, holes } of PARTS) {
    for (const [x, y] of holes) assert.ok(x > 2 && y > 2 && x < size[0] - 2 && y < size[1] - 2, name);
  }
});
