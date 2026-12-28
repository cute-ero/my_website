import assert from 'node:assert/strict';
import test from 'node:test';
import { DESKS, deskOf } from './desks';
import { AISLE, reroute, standing } from './walk';
import type { Point } from './walk';

const inside = (point: Point) =>
  DESKS.flatMap((desk) => desk.tops).some(
    (top) => point.x > top.x && point.x < top.x + top.width && point.y > top.y && point.y < top.y + top.height,
  );

test('a share of the way is measured along the route', () => {
  const route = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 30 }];
  assert.deepEqual(standing(route, 0).here, { x: 0, y: 0 });
  assert.deepEqual(standing(route, 0.5).here, { x: 10, y: 10 });
  assert.deepEqual(standing(route, 1).here, { x: 10, y: 30 });
});

test('he never walks through a desk, also when he is sent on half way', () => {
  for (const from of DESKS) {
    for (const to of DESKS) {
      for (const next of DESKS) {
        for (let turned = 0; turned <= 1; turned += 0.1) {
          const first = reroute(from.wayIn, 1, to.wayIn);
          const second = reroute(first, turned, next.wayIn);
          for (let share = 0; share <= 1; share += 0.02) {
            assert.ok(!inside(standing(second, share).here));
          }
          const end = standing(second, 1).here;
          assert.ok(Math.hypot(end.x - next.his.x, end.y - next.his.y) < 0.001);
        }
      }
    }
  }
});

test('every way in starts at the aisle and ends at the seat', () => {
  for (const desk of DESKS) {
    assert.equal(desk.wayIn[0].x, AISLE);
    assert.equal(desk.wayIn.at(-1)?.x, deskOf(desk.id).his.x);
  }
});
