import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CUT_PAUSE, MAX_SEATS, MIN_SEATS, seatsAfter, START_SEATS } from './seats.ts';
import { DAYS, Traffic } from './traffic.ts';

const LONG_AGO = Infinity;

test('one more seat only when all are taken and plenty is left', () => {
  assert.equal(seatsAfter(20, 0.5, true, LONG_AGO), 21);
  assert.equal(seatsAfter(20, 0.5, false, LONG_AGO), 20);
  assert.equal(seatsAfter(20, 0.2, true, LONG_AGO), 20);
  assert.equal(seatsAfter(MAX_SEATS, 0.5, true, LONG_AGO), MAX_SEATS);
});

test('half the seats when little is left, once in a while and never below the least', () => {
  assert.equal(seatsAfter(31, 0.05, true, LONG_AGO), 15);
  assert.equal(seatsAfter(31, 0.05, true, CUT_PAUSE / 2), 31);
  assert.equal(seatsAfter(5, 0, true, LONG_AGO), MIN_SEATS);
});

function play(name: string) {
  const traffic = new Traffic(DAYS.find((day) => day.name === name)!);
  const seats = [START_SEATS];
  let mostRunning = 0;
  while (!traffic.isOver && traffic.now < 60) {
    traffic.step(1 / 60);
    const now = traffic.pools[0].seats;
    if (now !== seats.at(-1)) seats.push(now);
    mostRunning = Math.max(mostRunning, traffic.pools[0].running.length);
  }
  const [openai, anthropic] = traffic.pools;
  return { traffic, openai, anthropic, seats, mostRunning };
}

test('a few calls change nothing', () => {
  const { openai, anthropic, seats } = play('A few calls');
  assert.deepEqual([openai.done, anthropic.done, openai.refused, anthropic.refused], [9, 4, 0, 0]);
  assert.deepEqual(seats, [START_SEATS]);
});

test('in the rush hour seats grow and are halved, and nothing is refused', () => {
  const { traffic, openai, anthropic, seats } = play('Rush hour');
  assert.equal(openai.refused + anthropic.refused, 0);
  assert.equal(openai.done, 150);
  assert.ok(Math.max(...seats) > START_SEATS + 5, 'they grow');
  assert.ok(seats.some((many, i) => many <= seats[i - 1] / 2), 'they are halved');
  assert.equal(anthropic.seats, START_SEATS, 'the other pool is left alone');
  assert.ok(traffic.now > 8 && traffic.now < 16, `it takes ${traffic.now.toFixed(1)} s`);
});

test('without the gateway about half of the same calls are refused', () => {
  const { openai, mostRunning } = play('No gateway');
  assert.ok(mostRunning > 80);
  assert.ok(openai.refused > 65 && openai.refused < 85, `${openai.refused} refused`);
  assert.equal(openai.done + openai.refused, 150);
});

test('no more calls run than there are seats when a cut has worn off', () => {
  const traffic = new Traffic(DAYS[1]);
  let over = 0;
  while (!traffic.isOver) {
    traffic.step(1 / 60);
    const [{ running, seats, cutAt }] = traffic.pools;
    const isAfterCut = traffic.now - cutAt < 2;
    if (!isAfterCut && running.length > seats) over += 1;
  }
  assert.equal(over, 0);
});

test('slow and uneven frames change nothing', () => {
  const endOf = (frames: number[]) => {
    const traffic = new Traffic(DAYS[1]);
    for (let i = 0; !traffic.isOver && i < 9000; i++) traffic.step(frames[i % frames.length]);
    return traffic.pools.map(({ done, refused }) => ({ done, refused }));
  };
  assert.deepEqual(endOf([0.05, 0.016, 0.033]), endOf([1 / 60]));
});
