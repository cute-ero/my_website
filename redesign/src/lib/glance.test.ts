import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXPERIENCE, itemOf, PROJECTS } from './glance.ts';

const ITEMS = [...EXPERIENCE, ...PROJECTS];

test('every job and project has an introduction, then points of about the same length', () => {
  for (const { name, points } of ITEMS) {
    assert.ok(points.length >= 4 && points.length <= 6, name);
    const [introduction, ...rest] = points;
    assert.ok(introduction.length <= 140, introduction);
    const long = rest.filter((point) => point.length > 92);
    assert.ok(long.length <= 1, `${name} has more than one long point`);
    for (const point of rest) assert.ok(point.length >= 80 && point.length <= 180, `${point.length}: ${point}`);
  }
});

test('every project leads to GitHub, and only jobs lead nowhere', () => {
  for (const { name, github } of PROJECTS) assert.ok(github?.startsWith('https://github.com/'), name);
  for (const { name, github, live } of EXPERIENCE) assert.ok(!github && !live, name);
});

test('every point ends with a full stop', () => {
  for (const { points } of ITEMS) {
    for (const point of points) assert.ok(point.endsWith('.'), point);
  }
});

test('an id finds its item, and an unknown one finds nothing', () => {
  assert.equal(new Set(ITEMS.map((item) => item.id)).size, ITEMS.length);
  assert.equal(itemOf('breader')?.name, 'Breader');
  assert.equal(itemOf('nope'), undefined);
  assert.equal(itemOf(undefined), undefined);
});
