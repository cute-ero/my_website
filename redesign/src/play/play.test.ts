import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PARTS } from '../showcase/pde/page.ts';
import { HOLES, WRONG } from '../showcase/pde/part.ts';
import { Crowd, crowdAt, firstFree, gridOf, seatAt } from './crowd.ts';
import { ALLOWED, FILE_HOLES, offBy, wrongIn } from './match.ts';
import { placeOf, shareOf } from './sheet.ts';

test('every part is on the sheet, crowded and apart', () => {
  for (const share of [0, 0.5, 1]) {
    PARTS.forEach((_, i) => {
      const { left, top, width, height } = placeOf(i, share);
      assert.ok(left >= 0 && top >= 0 && left + width <= 100.01 && top + height <= 100.01, `${i} at ${share}`);
    });
  }
});

test('crowded, parts lie over each other, and apart none does', () => {
  const pairsOver = (share: number) => {
    const places = PARTS.map((_, i) => placeOf(i, share));
    return places.flatMap((a, i) => places.slice(i + 1).filter((b) => a.left + a.width > b.left + 0.01 && b.left + b.width > a.left + 0.01 && a.top + a.height > b.top + 0.01 && b.top + b.height > a.top + 0.01)).length;
  };
  assert.ok(pairsOver(0) >= 4);
  assert.equal(pairsOver(1), 0);
});

test('all parts start together with the finger and end with it', () => {
  PARTS.forEach((_, i) => {
    assert.equal(shareOf(i, 0), 0);
    assert.equal(shareOf(i, 1), 1);
    assert.ok(shareOf(i, 0.6) >= shareOf(i, 0.5));
  });
});

test('the check finds the one hole that is off, and nothing in a file that is right', () => {
  assert.deepEqual(wrongIn(FILE_HOLES), [WRONG]);
  assert.deepEqual(wrongIn(HOLES), []);
  assert.equal(offBy(HOLES[WRONG], FILE_HOLES[WRONG]).toFixed(2), '6.35');
});

test('a hole that is off by less than the check allows passes', () => {
  const { x, y } = HOLES[0];
  assert.deepEqual(wrongIn(HOLES.with(0, { x: x + (ALLOWED - 0.05) / 25.4, y })), []);
  assert.deepEqual(wrongIn(HOLES.with(0, { x: x + (ALLOWED + 0.05) / 25.4, y })), [0]);
});

const ROOM = { width: 390, height: 440 };
const FINGER = { x: 195, y: 330 };

function run(crowd: Crowd, seconds: number, frame = 1 / 60) {
  for (let gone = 0; gone < seconds; gone += frame) crowd.step(frame, ROOM);
}

test('the first call is there the moment the finger is down, and in its seat soon after', () => {
  const crowd = new Crowd();
  crowd.hold(FINGER);
  assert.equal(crowd.dots.length, 1);
  assert.ok(crowd.press > 0);
  crowd.letGo();
  run(crowd, 0.4);
  const [dot] = crowd.dots;
  const seat = seatAt(0, ROOM);
  assert.ok(Math.hypot(dot.x - seat.x, dot.y - seat.y) < 12);
});

test('calls keep coming for as long as the finger is down, then all are answered and it is still', () => {
  const crowd = new Crowd();
  crowd.hold(FINGER);
  run(crowd, 5);
  const sent = crowd.done + crowd.taken + crowd.waiting;
  assert.ok(sent > 110, `${sent} in 5 s`);
  assert.ok(crowd.waiting > 20);
  crowd.letGo();
  run(crowd, 30);
  assert.equal(crowd.done, sent);
  assert.equal(crowd.isStill, true);
});

test('no two dots share a place, and no dot jumps', () => {
  const crowd = new Crowd();
  crowd.hold(FINGER);
  let before = new Map<number, { x: number; y: number }>();
  for (let i = 0; i < 1200; i++) {
    if (i === 700) crowd.letGo();
    crowd.step(1 / 60, ROOM);
    const places = crowd.dots.filter((dot) => !dot.isDone).map((dot) => `${dot.isSeated} ${dot.place}`);
    assert.equal(new Set(places).size, places.length);
    for (const { id, x, y } of crowd.dots) {
      const old = before.get(id);
      if (old) assert.ok(Math.hypot(x - old.x, y - old.y) < 45, `${id} went ${Math.hypot(x - old.x, y - old.y)}`);
    }
    before = new Map(crowd.dots.map(({ id, x, y }) => [id, { x, y }]));
  }
});

test('a finger that stays for a minute stays quick and in bounds', () => {
  const crowd = new Crowd();
  crowd.hold(FINGER);
  let mostSeats = 0;
  for (let i = 0; i < 3600; i++) {
    crowd.step(1 / 60, ROOM);
    mostSeats = Math.max(mostSeats, crowd.seats.length);
  }
  assert.ok(crowd.dots.length < 220, `${crowd.dots.length} dots`);
  assert.ok(seatAt(mostSeats - 1, ROOM).y < ROOM.height * 0.62, `${mostSeats} seats`);
  assert.ok(Math.min(...crowd.seats) >= 0);
});

test('seats stay inside of the room, on every size of phone', () => {
  for (const room of [ROOM, { width: 240, height: 180 }, { width: 500, height: 250 }, { width: 834, height: 800 }]) {
    const { cell, columns } = gridOf(room);
    assert.ok(columns >= 10 && columns * cell <= room.width + 1);
    for (let i = 0; i < 45; i++) {
      const { x, y } = seatAt(i, room);
      assert.ok(x > 0 && x < room.width && y > 0 && y < room.height, `${i}`);
    }
  }
});

test('the crowd leaves room for the finger, and the lowest free place is taken first', () => {
  const { x, y } = crowdAt(0, true);
  assert.ok(Math.hypot(x, y) > 30);
  assert.equal(firstFree(new Set([0, 1, 3])), 2);
  assert.equal(firstFree(new Set()), 0);
});
