import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pathOf, type Ask } from './asks.ts';
import { BREADER_MAP, BREADER_PHONE_PLAN, BREADER_PLAN } from './breaderPlan.ts';
import { CNC_PLAN } from './cncPlan.ts';
import { isOn, lineOf, meets, pointOn, stopsOf, TURNED_HEIGHT, type Line, type Plan } from './plans.ts';

// Everything that travels runs on a wire that is drawn, all the way.
function isWired(plan: Plan, way: string): boolean {
  const stops = stopsOf(plan, way);
  return stops.slice(1).every((stop, i) => {
    const [from, to] = lineOf(plan, [stops[i], stop]);
    return plan.wires.some((wire) => isOn(lineOf(plan, wire), from) && isOn(lineOf(plan, wire), to));
  });
}

// The room under each plan for its line of words, in letters.
const PLANS = [
  { plan: BREADER_PLAN, room: 44 },
  { plan: BREADER_MAP, room: 44 },
  { plan: CNC_PLAN, room: 38 },
  // Two lines on a phone.
  { plan: BREADER_PHONE_PLAN, room: 60 },
];

test('things only travel on wires, between nodes that exist', () => {
  for (const { plan } of PLANS) {
    const known = new Set(plan.nodes.map((node) => node.id));
    const steps = plan.runs.flatMap((run) => run.steps);
    const named = [plan.wires.flat(), plan.runs.flatMap((run) => run.off ?? []), steps.flatMap((step) => step.awake ?? [])];
    for (const id of named.flat()) assert.ok(known.has(id), id);
    for (const way of steps.flatMap((step) => step.send)) assert.ok(isWired(plan, way), way);
  }
});

test('it stops at every box on its way, but not at a copy that writes only pass by', () => {
  assert.deepEqual(stopsOf(BREADER_PLAN, 'app>home'), ['app', 'cdn', 'home']);
  assert.deepEqual(stopsOf(BREADER_PLAN, 'homeDb>app'), ['homeDb', 'home', 'cdn', 'app']);
  assert.deepEqual(stopsOf(BREADER_PLAN, 'home>supabase'), ['home', 'supabase']);
  assert.deepEqual(stopsOf(CNC_PLAN, 'readers>compare'), ['readers', 'check', 'compare']);
});

test('every node has a wire', () => {
  for (const { plan } of PLANS) {
    const lines = plan.wires.map((wire) => lineOf(plan, wire));
    for (const node of plan.nodes) assert.ok(lines.some((line) => meets(line, node)), node.id);
  }
});

test('no two wires cross or share a stretch', () => {
  const middles = (line: Line) => [0.25, 0.5, 0.75].map((share) => pointOn(line, share));
  for (const { plan } of PLANS) {
    const lines = plan.wires.map((wire) => lineOf(plan, wire));
    for (const [i, line] of lines.entries()) {
      const others = lines.filter((_, j) => j !== i);
      for (const middle of middles(line)) assert.ok(!others.some((other) => isOn(other, middle)), plan.wires[i].join());
    }
  }
});

test('on a phone no box touches another, and all are on the sheet', () => {
  for (const plan of [BREADER_PHONE_PLAN]) {
    const { wide, long } = plan.turned!;
    const tall = (TURNED_HEIGHT / long) * 100;
    const nodes = plan.nodes.filter((node) => !node.isElsewhere);
    for (const [i, one] of nodes.entries()) {
      const [first, last] = [one.rows[0], one.rows.at(-1)!];
      assert.ok(first - wide / 2 >= 0 && last + wide / 2 <= 100, one.id);
      assert.ok(one.x - tall / 2 >= -0.1 && one.x + tall / 2 <= 100.1, one.id);
      for (const other of nodes.slice(i + 1)) {
        const isBeside = first - other.rows.at(-1)! >= wide || other.rows[0] - last >= wide;
        const isUnder = Math.abs(one.x - other.x) >= tall;
        assert.ok(isBeside || isUnder, `${one.id} and ${other.id}`);
      }
    }
  }
});

test('the phone has every box and every run the wide map has', () => {
  for (const [phone, wide] of [[BREADER_PHONE_PLAN, BREADER_PLAN]]) {
    assert.deepEqual(phone.nodes.map((node) => node.id), wide.nodes.map((node) => node.id));
    assert.equal(phone.runs, wide.runs);
  }
});

test('what is said fits under the diagram', () => {
  for (const { plan, room } of PLANS) {
    const said = [...plan.runs.map((run) => run.says), ...plan.nodes.map((node) => node.tells ?? '')];
    for (const words of said) assert.ok(words.length <= room, words);
  }
});

const tall: Plan = {
  nodes: [
    { id: 'a', name: 'A', x: 10, rows: [20, 40] },
    { id: 'b', name: 'B', x: 50, rows: [40, 60] },
    { id: 'c', name: 'C', x: 10, rows: [80] },
    { id: 'd', name: 'D', x: 90, rows: [80] },
  ],
  wires: [],
  runs: [],
};

test('a wire runs along the row two nodes share, or down their column', () => {
  assert.deepEqual(lineOf(tall, ['a', 'b']), [[10, 40], [50, 40]]);
  assert.deepEqual(lineOf(tall, ['a', 'c']), [[10, 40], [10, 80]]);
  assert.throws(() => lineOf(tall, ['a', 'd']));
});

test('the way back is the same line, from its other end', () => {
  for (const [from, to] of [['a', 'b'], ['a', 'c']]) {
    assert.deepEqual(lineOf(tall, [to, from]), lineOf(tall, [from, to]).reverse());
  }
});

const ask = (path: string, more: Partial<Ask> = {}): Ask => ({ server: 'home', method: 'GET', path, answered: true, ...more });

test('all the phone can ask for travels on wires that are there, in a few words', () => {
  const paths = ['/v1/speech/say', '/v1/panels/x:1/kept', '/v1/manga/source/chapter/sw:1:x:1/4', '/v1/sync/push', '/v1/speech'];
  for (const server of ['home', 'gcp', 'azure'] as const) {
    for (const answered of [true, false]) {
      for (const address of paths) {
        const path = pathOf(ask(address, { server, answered }));
        const ways = path?.steps.flatMap((step) => step.send) ?? [];
        for (const way of ways) assert.ok(isWired(BREADER_PLAN, way), `${server}: ${way}`);
        assert.ok((path?.says ?? '').length <= 44, path?.says);
      }
    }
  }
});

test('a server that is off gets the ask, and nothing is said about it', () => {
  assert.deepEqual(pathOf(ask('/v1/sync/push', { answered: false })), { steps: [{ send: ['app>home'] }] });
});

test('timing a server is not worth drawing', () => {
  assert.equal(pathOf(ask('/health')), undefined);
});
