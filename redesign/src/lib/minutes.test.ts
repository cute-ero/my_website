import assert from 'node:assert/strict';
import { test } from 'node:test';
import { minutesOf } from './minutes.ts';
import { BLOGS, type Note } from './notes.ts';

const blogOf = (words: number, more: Partial<Note> = {}): Note => ({
  id: 'a-blog',
  name: 'Name',
  date: '1 Jan 2026',
  body: [Array(words - 1).fill('word').join(' ')],
  ...more,
});
const video = { src: '', poster: '', caption: '', seconds: 266 };
const map = BLOGS.notes.find((blog) => blog.map)?.map;

test('a part of a minute counts as a whole one', () => {
  assert.equal(minutesOf(blogOf(150)), 1);
  assert.equal(minutesOf(blogOf(151)), 2);
});

test('a map and a video take time too', () => {
  assert.ok(map);
  assert.equal(minutesOf(blogOf(150, { map })), 2);
  assert.equal(minutesOf(blogOf(150, { video })), 6);
});

test('only what is read counts, not an address or a lone sign', () => {
  const body = ['one [two three](https://example.com/a-long/address) -> four'];
  const words = Array(145).fill('word').join(' ');
  assert.equal(minutesOf(blogOf(1, { body: [...body, words] })), 1);
  assert.equal(minutesOf(blogOf(1, { body: [...body, `${words} more`] })), 2);
});

test('no blog says less than it takes', () => {
  for (const blog of BLOGS.notes) {
    const signs = blog.body.join(' ').length;
    // Nobody reads more than 1500 signs a minute with care.
    assert.ok(minutesOf(blog) >= signs / 1500, blog.id);
  }
});
