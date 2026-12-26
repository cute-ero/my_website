import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pathOf, type Ask } from './asks.ts';
import { BREADER_PLAN } from './breaderPlan.ts';
import { isOn, lineOf, meets, pointOn, type Line, type Plan, type Wire } from './plans.ts';

// Everything that travels runs on a wire that is drawn, all the way.
function isWired(plan: Plan, way: string): boolean {
  const [from, to] = lineOf(plan, way.split('>') as Wire);
  return plan.wires.some((wire) => {
    const line = lineOf(plan, wire);
    return isOn(line, from) && isOn(line, to);
  });
}

const steps = BREADER_PLAN.runs.flatMap((run) => run.steps);

test('things only travel on wires, between nodes that exist', () => {
  const known = new Set(BREADER_PLAN.nodes.map((node) => node.id));
  for (const id of BREADER_PLAN.wires.flat()) assert.ok(known.has(id), id);
  for (const id of BREADER_PLAN.runs.flatMap((run) => run.off ?? [])) assert.ok(known.has(id), id);
  for (const step of steps) {
    for (const way of step.send) assert.ok(isWired(BREADER_PLAN, way), way);
    for (const id of step.awake ?? []) assert.ok(known.has(id), id);
  }
});

test('every node has a wire', () => {
  const lines = BREADER_PLAN.wires.map((wire) => lineOf(BREADER_PLAN, wire));
  for (const node of BREADER_PLAN.nodes) assert.ok(lines.some((line) => meets(line, node)), node.id);
});

test('no two wires cross or share a stretch', () => {
  const lines = BREADER_PLAN.wires.map((wire) => lineOf(BREADER_PLAN, wire));
  const middles = (line: Line) => [0.25, 0.5, 0.75].map((share) => pointOn(line, share));
  for (const [i, line] of lines.entries()) {
    const others = lines.filter((_, j) => j !== i);
    for (const middle of middles(line)) assert.ok(!others.some((other) => isOn(other, middle)), BREADER_PLAN.wires[i].join());
  }
});

test('what a run says fits on one line under the diagram', () => {
  for (const { says } of BREADER_PLAN.runs) assert.ok(says.length <= 44, says);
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
