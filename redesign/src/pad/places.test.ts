import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLOGS, IDEAS, noteById, SECTIONS, sectionOf } from '../lib/notes.ts';
import { readPlace } from '../lib/place.ts';
import { addressOfNote, isNewScreen, sectionAt } from './places.ts';

const at = (address: string) => sectionAt(readPlace(address));
const isNew = (from: string, to: string) => isNewScreen(readPlace(from), readPlace(to));
const BLOG = `/scratchpad/${BLOGS.notes[0].id}`;
const IDEA = `/scratchpad#${IDEAS.notes[0].id}`;

test('an address of the scratchpad leads to a section, or to a note in one', () => {
  for (const section of SECTIONS) assert.equal(at(`/scratchpad#${section.id}`), section);
  assert.equal(at('/scratchpad#heisenbug'), sectionOf(noteById('heisenbug')!));
  assert.equal(at('/scratchpad'), undefined);
  assert.equal(at('/scratchpad#nothing'), undefined);
  assert.equal(at(BLOG), undefined);
  assert.equal(at('/#home/blogs'), undefined);
});

test('no note has the name of a section', () => {
  for (const { id } of SECTIONS) assert.equal(noteById(id), undefined);
});

test('the address of a note leads to it', () => {
  for (const section of SECTIONS) {
    for (const note of section.notes) {
      const place = readPlace(addressOfNote(section, note));
      assert.equal(place.blog ?? place.item, note.id);
    }
  }
});

test('a section, a note and a blog are screens of their own', () => {
  assert.equal(isNew('/scratchpad', '/scratchpad#blogs'), true);
  assert.equal(isNew('/scratchpad#heisenbug', '/scratchpad'), true);
  assert.equal(isNew('/scratchpad#ideas', IDEA), true);
  assert.equal(isNew('/scratchpad#blogs', BLOG), true);
  assert.equal(isNew(BLOG, '/scratchpad'), true);
});

test('so are the parts of the site, also from a blog', () => {
  assert.equal(isNew('/#home/pde', '/#showcase'), true);
  assert.equal(isNew('/scratchpad#blogs', '/#home'), true);
  assert.equal(isNew(BLOG, '/#showcase'), true);
});

test('some addresses lead to the screen that is there', () => {
  assert.equal(isNew('/#home', '/#home/jello'), false);
  assert.equal(isNew('/scratchpad', '/scratchpad#nothing'), false);
  assert.equal(isNew(BLOG, BLOG), false);
  assert.equal(isNew(IDEA, IDEA), false);
});
