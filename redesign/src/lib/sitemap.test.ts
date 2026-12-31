import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BLOGS } from './notes.ts';

test('the sitemap names home, the scratchpad and every blog', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8');
  const listed = [...sitemap.matchAll(/<loc>https:\/\/www\.anubhav-qt\.dev(.*)<\/loc>/g)].map(([, path]) => path);
  const blogs = BLOGS.notes.map(({ id }) => `/scratchpad/${id}`);
  assert.deepEqual(listed, ['/', '/scratchpad', ...blogs]);
});
