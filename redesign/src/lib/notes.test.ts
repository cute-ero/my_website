import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogById, BLOGS, IDEAS, LATEST_BLOG, noteById, sectionOf, SECTIONS } from './notes.ts';

const ALL = SECTIONS.flatMap((section) => section.notes);

test('every note has an address of its own', () => {
  const ids = ALL.map((note) => note.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test('every section is newest first', () => {
  for (const { name, notes } of SECTIONS) {
    const times = notes.map((note) => Date.parse(note.date));
    assert.ok(times.every(Number.isFinite), name);
    assert.deepEqual(times, times.toSorted((a, b) => b - a), name);
  }
});

test('a blog opens as a page, and a short note does not', () => {
  assert.equal(blogById(LATEST_BLOG.id), LATEST_BLOG);
  assert.equal(noteById(LATEST_BLOG.id), undefined);
  assert.equal(noteById('heisenbug')?.id, 'heisenbug');
  assert.equal(blogById('heisenbug'), undefined);
  assert.equal(blogById(undefined), undefined);
});

test('a note knows its section', () => {
  assert.equal(sectionOf(IDEAS.notes[0]), IDEAS);
  assert.equal(sectionOf(LATEST_BLOG), BLOGS);
});

test('every blog says what its page shows on top', () => {
  for (const blog of BLOGS.notes) assert.ok(blog.line && blog.minutes && blog.body.length > 0, blog.id);
});
