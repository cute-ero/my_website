import assert from 'node:assert/strict';
import { test } from 'node:test';
import { letterAt, pairUp, rulesAt, TIME } from './dots.ts';
import type { Letter, Rule } from './letters.ts';

const PRESS = { x: 0, y: 0 };
const COLORS = ['red', 'gold'];

const letter = (text: string, x: number, y: number, phrase?: object): Letter => ({
  text,
  x,
  y,
  foot: 4,
  width: 10,
  font: '400 15px mono',
  color: 'grey',
  phrase,
  size: 1,
  dot: { radius: 2, color: 'grey' },
});

const line = (word: string, y: number, phrase?: object) => [...word].map((text, i) => letter(text, i * 10, y, phrase));
const rule = (width: number): Rule => ({ right: 100, bottom: 10, width, height: 2, color: 'grey' });

const shown = ({ text, x, y, size }: Letter) => `${text} ${x} ${y} ${size}`;

test('it starts with the old words and ends with the new ones, each whole and in its place', () => {
  const before = line('precision', 0);
  const after = line('bread', 40);
  const trips = pairUp(before, after, PRESS, COLORS);

  const first = trips.map((trip) => shown(letterAt(trip, 0)));
  assert.deepEqual(first.toSorted(), before.map(shown).toSorted());

  const last = trips.filter((trip) => trip.to).map((trip) => shown(letterAt(trip, TIME)));
  assert.deepEqual(last.toSorted(), after.map(shown).toSorted());
});

test('old letters nobody needs shrink to nothing', () => {
  const spare = pairUp(line('precision', 0), line('bread', 40), PRESS, COLORS).filter((trip) => !trip.to);
  assert.equal(spare.length, 4);
  for (const trip of spare) {
    const end = letterAt(trip, TIME);
    assert.equal(end.size, 0);
    assert.equal(end.dot.radius, 0);
  }
});

test('when there are more new letters, every one still comes out of an old one', () => {
  const trips = pairUp(line('dodo', 0), line('precision', 40), PRESS, COLORS);
  assert.equal(trips.length, 9);
  assert.equal(new Set(trips.map((trip) => trip.from)).size, 4);
});

test('halfway, a letter is only a dot', () => {
  for (const trip of pairUp(line('jello', 0), line('dodos', 40), PRESS, COLORS)) {
    assert.equal(letterAt(trip, trip.late + 300).size, 0);
  }
});

test('the letters next to the press go before the ones far from it', () => {
  const trips = pairUp([letter('a', 0, 0), letter('z', 900, 0)], [letter('b', 0, 40), letter('y', 900, 40)], PRESS, COLORS);
  const late = Object.fromEntries(trips.map((trip) => [trip.from.text, trip.late]));
  assert.ok(late.a <= 80);
  assert.ok(late.z >= 120);
});

test('the dots of one group of key words share a color, and the others keep their own', () => {
  const trips = pairUp(line('jello', 0), [...line('key', 40, {}), ...line('no', 80)], PRESS, COLORS);
  const keys = new Set(trips.filter((trip) => trip.to?.phrase).map((trip) => trip.color));
  assert.equal(keys.size, 1);
  assert.ok(COLORS.includes([...keys][0]));
  assert.ok(trips.filter((trip) => !trip.to?.phrase).every((trip) => trip.color === 'grey'));
});

test('a click halfway goes on from where the dots are', () => {
  const halfway = pairUp(line('jello', 0), line('dodos', 40), PRESS, COLORS).map((trip) => letterAt(trip, 350));
  const next = pairUp(halfway, line('bread', 80), PRESS, COLORS).map((trip) => letterAt(trip, 0));
  assert.deepEqual(next.map(shown).toSorted(), halfway.map(shown).toSorted());
});

test('after a click halfway, a dot does not wait to shrink again', () => {
  const dot = { ...letter('a', 0, 0), size: 0 };
  const [trip] = pairUp([dot], [letter('b', 0, 40)], PRESS, COLORS);
  // Alone it is the nearest one, so only chance can hold it back.
  assert.ok(trip.late < 0);
  // Any way will do: chance can swing it back a little first.
  const { x, y } = letterAt(trip, 150);
  assert.ok(Math.hypot(x, y) > 0);
});

test('a page without words changes into nothing, and does not fail', () => {
  assert.deepEqual(pairUp([], line('dodo', 0), PRESS, COLORS), []);
});

test('the lines after the headings go from their old width to the new one', () => {
  const widths = (rules: Rule[]) => rules.map(({ width }) => width);
  assert.deepEqual(widths(rulesAt([rule(80)], [rule(60), rule(50)], 0)), [80, 0]);
  assert.deepEqual(widths(rulesAt([rule(80)], [rule(60), rule(50)], TIME)), [60, 50]);
  assert.deepEqual(widths(rulesAt([rule(80), rule(50)], [rule(60)], TIME)), [60, 0]);
});
