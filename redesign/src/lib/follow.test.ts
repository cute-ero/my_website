import assert from 'node:assert/strict';
import { test } from 'node:test';
import { innerAddress } from './follow.ts';

/** What a click on a link leads to, on a page of this site. */
function follow(page: string, link: string, event: Partial<MouseEvent> = {}) {
  const here = new URL(page, 'https://site.test');
  const { origin, pathname, hash } = new URL(link, here);
  globalThis.location = here as unknown as Location;
  const target = { closest: () => ({ target: '', origin, pathname, hash }) };
  return innerAddress({ button: 0, target, ...event } as unknown as MouseEvent);
}

test('a link to another page of the site is followed here', () => {
  assert.equal(follow('/#home', '/scratchpad'), '/scratchpad');
  assert.equal(follow('/scratchpad', '/#showcase'), '/#showcase');
});

test('so is one to a place on the scratchpad, so that `< back` knows where the reader came from', () => {
  assert.equal(follow('/scratchpad', '/scratchpad#blogs'), '/scratchpad#blogs');
});

test('the browser itself goes from place to place on home and the showcase', () => {
  assert.equal(follow('/#home', '/#showcase'), undefined);
});

test('every other click is left to the browser', () => {
  assert.equal(follow('/#home', 'https://breader.site/'), undefined);
  assert.equal(follow('/#home', '/scratchpad', { metaKey: true }), undefined);
  assert.equal(follow('/#home', '/scratchpad', { button: 1 }), undefined);
});
