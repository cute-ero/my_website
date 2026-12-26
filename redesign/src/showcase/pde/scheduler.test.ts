import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BUDGET, isBig, MOST_JOBS, Scheduler } from './scheduler.ts';

const sizesOf = (jobs: { memory: number }[]) => jobs.map((job) => job.memory);

test('big jobs go one at a time, and small ones fill the room beside them', () => {
  const scheduler = new Scheduler();
  for (const memory of [1050, 1050, 300, 100]) scheduler.add(memory, 1);
  scheduler.step(0.1);
  assert.deepEqual(sizesOf(scheduler.running), [300, 100, 1050]);
  assert.deepEqual(sizesOf(scheduler.waiting), [1050]);
});

test('a small job steps aside only when it could not go beside the big one at all', () => {
  const startedOf = (sizes: number[]) => {
    const scheduler = new Scheduler();
    for (const memory of sizes) scheduler.add(memory, 1);
    scheduler.step(0.1);
    return sizesOf(scheduler.running);
  };
  assert.deepEqual(startedOf([1050, 550, 100]), [100, 1050], 'the 550 steps aside');
  assert.deepEqual(startedOf([1050, 300, 450, 100]), [300, 1050], 'the 450 holds the line');
});

test('a waiting big job is not kept out by small ones that come later', () => {
  const scheduler = new Scheduler();
  for (let i = 0; i < 3; i++) scheduler.add(450, 1);
  scheduler.step(0.1);
  assert.equal(scheduler.used, 1350);
  scheduler.add(1050, 1);
  scheduler.add(450, 1);
  scheduler.step(0.1);
  assert.deepEqual(sizesOf(scheduler.waiting), [1050, 450]);
  scheduler.step(1);
  scheduler.step(0.1);
  assert.deepEqual(sizesOf(scheduler.running).sort(), [1050, 450]);
});

test('twelve drawings at once all finish, and the memory is never over', () => {
  const scheduler = new Scheduler();
  for (let i = 0; i < 12; i++) {
    scheduler.add(1050, 1);
    scheduler.add([300, 450, 200][i % 3], 1);
  }
  let seconds = 0;
  while (!scheduler.isIdle && seconds < 60) {
    scheduler.step(1 / 60);
    seconds += 1 / 60;
    assert.ok(scheduler.used <= BUDGET, `${scheduler.used} MB`);
    assert.ok(scheduler.running.length <= MOST_JOBS);
    assert.ok(scheduler.running.filter(isBig).length <= 1);
  }
  assert.ok(scheduler.isIdle, 'all are done');
});
