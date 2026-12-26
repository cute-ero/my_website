import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bowOf, BREADER_PLAN, pointOn, wireOf, type Plan } from './plans.ts';

const PLANS: Record<string, Plan> = { breader: BREADER_PLAN };

test('things only travel on wires, between nodes that exist', () => {
  for (const [name, plan] of Object.entries(PLANS)) {
    const known = new Set(plan.nodes.map((node) => node.id));
    for (const { between } of plan.wires) for (const id of between) assert.ok(known.has(id), `${name}: ${id}`);
    for (const step of plan.runs.flatMap((run) => run.steps)) {
      for (const way of step.send) assert.ok(wireOf(plan, way), `${name}: ${way}`);
      for (const id of [...(step.off ?? []), ...(step.awake ?? [])]) assert.ok(known.has(id), `${name}: ${id}`);
    }
  }
});

test('a step fits on one line under the diagram', () => {
  const steps = Object.values(PLANS).flatMap((plan) => plan.runs).flatMap((run) => run.steps);
  for (const { says } of steps) assert.ok(says.length <= 44, says);
});

test('a wire starts and ends at its nodes, also when it is bowed', () => {
  const plan: Plan = {
    nodes: [
      { id: 'one', name: 'One', at: [20, 40] },
      { id: 'two', name: 'Two', at: [80, 40] },
    ],
    wires: [{ between: ['one', 'two'], bend: 15 }],
    runs: [],
  };
  const bow = bowOf(plan, plan.wires[0]);
  assert.deepEqual(pointOn(bow, 0), [20, 40]);
  assert.deepEqual(pointOn(bow, 1), [80, 40]);
  assert.deepEqual(pointOn(bow, 0.5), [50, 25]);
});

test('the way back runs on the same wire', () => {
  assert.equal(wireOf(BREADER_PLAN, 'home>reader')?.isBack, true);
  assert.equal(wireOf(BREADER_PLAN, 'reader>home')?.isBack, false);
  assert.equal(wireOf(BREADER_PLAN, 'reader>mumbai'), undefined);
});
