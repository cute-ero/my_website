import assert from 'node:assert/strict';
import test from 'node:test';
import { ARCS, turnTo } from './wheel';

test('ten months of Anchorate have their middle at the end of May', () => {
  const anchorate = ARCS.find((arc) => arc.place.id === 'anchorate');
  assert.equal(anchorate?.middle, 150);
});

test('the wheel never turns more than half way round', () => {
  for (let current = -720; current <= 720; current += 15) {
    for (const arc of ARCS) {
      const next = turnTo(current, arc.middle);
      assert.ok(Math.abs(next - current) <= 180);
      assert.equal(Math.abs(next + arc.middle - 90) % 360, 0);
    }
  }
});
