import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXPERIENCE, PROJECTS } from '../lib/glance.ts';
import { readPlace } from '../lib/place.ts';
import { addressOf, isMe, NAMES, pickedBy } from './names.ts';

test('the wheel has every job and project once, with About Me between them', () => {
  const me = NAMES.findIndex(isMe);
  assert.equal(NAMES.length, EXPERIENCE.length + PROJECTS.length + 1);
  assert.equal(new Set(NAMES.map(({ id }) => id)).size, NAMES.length);
  assert.deepEqual(NAMES.slice(0, me).toReversed(), EXPERIENCE);
  assert.deepEqual(NAMES.slice(me + 1), PROJECTS);
});

test('the address of a name picks that name again', () => {
  for (const item of NAMES) assert.equal(pickedBy(readPlace(addressOf(item)).item), item, item.name);
});

test('an address nobody knows is about me', () => {
  for (const id of [undefined, '', 'nothing', 'PDE', 'me']) assert.ok(isMe(pickedBy(id)), id);
});
