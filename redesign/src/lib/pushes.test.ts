import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Pushes } from './pushes.ts';

type Move = [time: number, move: number];

/** Where a list of moves leads, with a zero for every move that leads nowhere left out. */
function ways(moves: Move[]): number[] {
  const pushes = new Pushes();
  return moves.map(([time, move]) => pushes.read(move, time)).filter((way) => way !== 0);
}

// It grows for five moves, then runs out slowly, as a trackpad does.
function swipe(start: number, way = 1, end = 1200): Move[] {
  const moves: Move[] = [];
  for (let i = 0; i * 16 < end; i++) {
    const size = i < 5 ? 6 + i * 14 : Math.max(1, Math.round(62 * 0.93 ** (i - 4)));
    moves.push([start + i * 16, way * size]);
  }
  return moves;
}

test('one notch of a wheel is enough', () => {
  assert.deepEqual(ways([[0, 100]]), [1]);
  assert.deepEqual(ways([[0, -100]]), [-1]);
});

test('a wheel that turns on without a pause leads one window on', () => {
  assert.deepEqual(ways([[0, 100], [90, 100], [180, 100], [270, 100]]), [1]);
});

test('a pause makes the next notch count again', () => {
  assert.deepEqual(ways([[0, 100], [300, 100]]), [1, 1]);
});

test('a swipe counts once, however long it runs out', () => {
  assert.deepEqual(ways(swipe(0)), [1]);
});

test('a second swipe counts while the first one still runs out', () => {
  assert.deepEqual(ways([...swipe(0, 1, 640), ...swipe(640)]), [1, 1]);
});

test('turning around counts at once', () => {
  assert.deepEqual(ways([...swipe(0, 1, 200), ...swipe(200, -1)]), [1, -1]);
});

test('one big move in a swipe that runs out is chance', () => {
  const moves = swipe(0);
  moves[40][1] *= 3;
  assert.deepEqual(ways(moves), [1]);
});

test('a slow drag counts, a finger that only rests does not', () => {
  assert.deepEqual(ways([[0, 3], [16, 3], [32, 3]]), [1]);
  assert.deepEqual(ways([[0, 1], [16, 2], [32, -1], [48, 1]]), []);
});

test('a push that something else used leads nowhere when that is at its end', () => {
  const pushes = new Pushes();
  pushes.leave(40, 0);
  pushes.leave(50, 16);
  assert.equal(pushes.read(45, 32), 0);
  assert.equal(pushes.read(100, 400), 1);
});
