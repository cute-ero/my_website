import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLOGS, IDEAS, INTERESTING, noteById, SECTIONS, sectionOf } from '../lib/notes.ts';
import { readPlace } from '../lib/place.ts';
import { addressOfNote, phoneTurnOf, sectionAt, tileOf } from './places.ts';

const at = (address: string) => sectionAt(readPlace(address));
const between = (from: string, to: string) => phoneTurnOf(readPlace(from), readPlace(to));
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

test('a tile grows and shrinks, and what is inside a section changes with dots', () => {
  assert.equal(between('/scratchpad', '/scratchpad#blogs'), 'scratchpad scratchpad');
  assert.equal(between('/scratchpad#heisenbug', '/scratchpad'), 'scratchpad scratchpad');
  assert.equal(between('/scratchpad#ideas', IDEA), 'dots');
  assert.equal(between('/scratchpad#blogs', BLOG), 'dots');
  assert.equal(between(BLOG, '/scratchpad'), 'dots');
});

test('the parts of the site turn into each other, also from a blog', () => {
  assert.equal(between('/#home/pde', '/#showcase'), 'home showcase');
  assert.equal(between('/scratchpad#blogs', '/#home'), 'scratchpad home');
  assert.equal(between(BLOG, '/#showcase'), 'scratchpad showcase');
});

test('nothing turns while the screen stays the same', () => {
  assert.equal(between('/#home', '/#home/jello'), undefined);
  assert.equal(between('/scratchpad', '/scratchpad#nothing'), undefined);
  assert.equal(between(BLOG, BLOG), undefined);
  assert.equal(between(IDEA, IDEA), undefined);
});

test('the tile that moves is the one of the section, or else the one the showcase grows from', () => {
  const tile = (from: string, to: string) => tileOf(readPlace(from), readPlace(to));
  assert.equal(tile('/scratchpad', '/scratchpad#blogs'), BLOGS);
  assert.equal(tile(IDEA, '/scratchpad'), IDEAS);
  assert.equal(tile('/scratchpad', '/#showcase'), INTERESTING);
  assert.equal(tile('/#showcase', '/scratchpad#ideas'), IDEAS);
});
