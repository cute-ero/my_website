import { seatsAfter, START_SEATS } from './seats';

// A made-up day at the gateway: apps send calls, each provider allows so many at a time, and the
// seats in between follow the real rules. All times are in seconds.
export type PoolName = 'openai' | 'anthropic';

export interface Call {
  id: number;
  app: number;
  pool: PoolName;
  at: number;
}

export interface Day {
  name: string;
  says: string;
  hasGateway: boolean;
  calls: Call[];
}

// How long a call is on its way to the gateway, and then to its provider.
export const TO_GATEWAY = 1.1;
export const TO_PROVIDER = 1;
const UNTIL_ANSWER = TO_PROVIDER + 0.3;
const UNTIL_DONE = UNTIL_ANSWER + 1.2;

export const TICK = 1 / 60;

// How long a box stays lit after a call reached it.
const LIGHT = 0.4;

// What a provider allows at once, and how fast that comes back.
const LIMIT = 60;
const BACK_PER_SECOND = 10;

interface Running {
  id: number;
  since: number;
  isAnswered: boolean;
  isRefused: boolean;
}

/** How far a call is on its way to its provider (0 to 1). */
export const shareGone = (call: Running, now: number) => Math.min(1, (now - call.since) / TO_PROVIDER);

export interface Pool {
  name: PoolName;
  seats: number;
  cutAt: number;
  left: number;
  waiting: number[];
  running: Running[];
  done: number;
  refused: number;
}

export const newPool = (name: PoolName): Pool => ({
  name,
  seats: START_SEATS,
  cutAt: -Infinity,
  left: LIMIT,
  waiting: [],
  running: [],
  done: 0,
  refused: 0,
});

/** The share of its limit a provider has left. */
export const shareLeft = (pool: Pool) => Math.max(0, pool.left / LIMIT);

/** One tick of a pool: its limit comes back a little, answers come in, and free seats are taken. */
export function tickPool(pool: Pool, now: number, hasGateway = true) {
  pool.left = Math.min(LIMIT, pool.left + BACK_PER_SECOND * TICK);
  hear(pool, now, hasGateway);
  seat(pool, now, hasGateway);
}

// The answers that came in, and the seats given back.
function hear(pool: Pool, now: number, hasGateway: boolean) {
  for (const call of pool.running) {
    if (call.isAnswered || now - call.since < UNTIL_ANSWER) continue;
    call.isAnswered = true;
    if (!hasGateway) continue;
    const areAllTaken = pool.running.length >= pool.seats;
    const seats = seatsAfter(pool.seats, shareLeft(pool), areAllTaken, now - pool.cutAt);
    if (seats < pool.seats) pool.cutAt = now;
    pool.seats = seats;
  }
  const isOver = (call: Running) => now - call.since >= UNTIL_DONE;
  const over = pool.running.filter(isOver);
  pool.refused += over.filter((call) => call.isRefused).length;
  pool.done += over.filter((call) => !call.isRefused).length;
  pool.running = pool.running.filter((call) => !isOver(call));
}

function seat(pool: Pool, now: number, hasGateway: boolean) {
  while (pool.waiting.length > 0) {
    if (hasGateway && pool.running.length >= pool.seats) return;
    const isRefused = pool.left < 1;
    if (!isRefused) pool.left -= 1;
    pool.running.push({ id: pool.waiting.shift()!, since: now, isAnswered: false, isRefused });
  }
}

/** Calls to one pool, spread evenly over some seconds and over the apps. */
function callsTo(pool: PoolName, count: number, seconds: number, apps: number[]): Omit<Call, 'id'>[] {
  return Array.from({ length: count }, (_, i) => ({ pool, app: apps[i % apps.length], at: (i / count) * seconds }));
}

function dayOf(...groups: Omit<Call, 'id'>[][]): Call[] {
  return groups.flat().map((call, id) => ({ ...call, id }));
}

const RUSH = dayOf(callsTo('openai', 150, 2, [1, 2, 1, 3]), callsTo('anthropic', 26, 5, [0]));

export const DAYS: Day[] = [
  {
    name: 'A few calls',
    says: 'Every call finds a free seat and goes at once',
    hasGateway: true,
    calls: dayOf(callsTo('openai', 9, 2.4, [1, 2, 3]), callsTo('anthropic', 4, 2.4, [0])),
  },
  {
    name: 'Rush hour',
    says: 'Calls wait their turn while the seats follow the limit',
    hasGateway: true,
    calls: RUSH,
  },
  {
    name: 'No gateway',
    says: 'All go at once, and about half of them are refused',
    hasGateway: false,
    calls: RUSH,
  },
];

export class Traffic {
  now = 0;
  private owed = 0;
  pools: Pool[] = [newPool('openai'), newPool('anthropic')];

  constructor(readonly day: Day) {}

  get isOver() {
    const handled = this.pools.reduce((sum, pool) => sum + pool.done + pool.refused, 0);
    return handled === this.day.calls.length;
  }

  /** The calls on their way to the gateway, each with how far it is (0 to 1). */
  get coming(): { call: Call; share: number }[] {
    const coming = this.day.calls.filter(({ at }) => at <= this.now && at + TO_GATEWAY > this.now);
    return coming.map((call) => ({ call, share: (this.now - call.at) / TO_GATEWAY }));
  }

  /** Whether a call reached the gateway a moment ago. */
  get isGatewayLit(): boolean {
    return this.day.calls.some(({ at }) => this.isJustNow(at + TO_GATEWAY));
  }

  /** Whether a call reached this provider a moment ago. */
  isProviderLit(pool: Pool): boolean {
    return pool.running.some(({ since }) => this.isJustNow(since + TO_PROVIDER));
  }

  private isJustNow(time: number) {
    return time <= this.now && this.now - time < LIGHT;
  }

  /** Goes on by some time, always in the same small ticks, so a slow page changes nothing. */
  step(seconds: number) {
    this.owed += seconds;
    while (this.owed >= TICK) {
      this.owed -= TICK;
      this.tick();
    }
  }

  private tick() {
    const before = this.now;
    this.now += TICK;
    for (const pool of this.pools) {
      for (const { id, at } of this.day.calls.filter((call) => call.pool === pool.name)) {
        const arrives = at + TO_GATEWAY;
        if (arrives > before && arrives <= this.now) pool.waiting.push(id);
      }
      tickPool(pool, this.now, this.day.hasGateway);
    }
  }
}
