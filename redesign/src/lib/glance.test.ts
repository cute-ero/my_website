import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ABOUT_ME, EXPERIENCE, itemOf, PROJECTS, QUICK_LINKS } from './glance.ts';
import { partsOf } from './keyWords.ts';
import { LATEST_BLOG, SECTIONS } from './notes.ts';
import { readPlace } from './place.ts';

const ITEMS = [...EXPERIENCE, ...PROJECTS];

test('every job and project has an introduction, then points of about the same length', () => {
  for (const { name, points, song } of ITEMS) {
    const [least, most, shortest] = song ? [2, 3, 60] : [4, 6, 80];
    assert.ok(points.length >= least && points.length <= most, name);
    const [introduction, ...rest] = points.map((point) => point.replaceAll('*', ''));
    assert.ok(introduction.length <= 140, introduction);
    const long = rest.filter((point) => point.length > 92);
    assert.ok(long.length <= 1, `${name} has more than one long point`);
    for (const point of rest) assert.ok(point.length >= shortest && point.length <= 180, `${point.length}: ${point}`);
  }
});

test('every job has its time, and no project does', () => {
  for (const { name, period } of EXPERIENCE) assert.match(period ?? '', /^[A-Z][a-z]{2} \d{4} - ([A-Z][a-z]{2} \d{4}|Present)$/, name);
  for (const { name, period } of PROJECTS) assert.ok(!period, name);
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

test('every point has one or two key words, and never more than half of it', () => {
  for (const point of [ABOUT_ME[1], ...ITEMS.flatMap((item) => item.points)]) {
    const parts = partsOf(point);
    const keys = parts.filter((part) => part.isKey);
    assert.equal(parts.length, keys.length * 2 + 1, `a star without its pair: ${point}`);
    assert.ok(keys.length === 1 || keys.length === 2, point);
    const length = keys.reduce((sum, key) => sum + key.text.length, 0);
    assert.ok(length > 0 && length <= point.length / 2, point);
  }
});

test('an id finds its item, and an unknown one finds nothing', () => {
  assert.equal(new Set(ITEMS.map((item) => item.id)).size, ITEMS.length);
  assert.equal(itemOf('breader')?.name, 'Breader');
  assert.equal(itemOf('nope'), undefined);
  assert.equal(itemOf(undefined), undefined);
});

test('the first two quick links lead to the showcase, the third to the newest blog', () => {
  const [flagship, work, blog] = QUICK_LINKS;
  assert.equal(QUICK_LINKS.length, 3);
  assert.equal(readPlace(flagship.href).part, 'showcase');
  assert.equal(readPlace(work.href).part, 'showcase');
  assert.ok(blog.href.endsWith(`/scratchpad/${LATEST_BLOG.id}`));
  assert.equal(blog.text, LATEST_BLOG.name);
});

test('blogs are kept newest first, so the first one is the latest', () => {
  const [blogs] = SECTIONS;
  assert.equal(blogs.id, 'blogs');
  const times = blogs.notes.map((note) => Date.parse(note.date));
  assert.deepEqual(times, times.toSorted((a, b) => b - a));
});
