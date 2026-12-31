import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIGURES, PIECES, TABLE } from './figures';

for (const [project, figure] of Object.entries(FIGURES)) {
  test(`${project} is cut from exactly the ten pieces`, () => {
    const used = figure.map((lay) => lay.piece);
    assert.deepEqual(used.toSorted(), PIECES.toSorted());
  });

  test(`${project} stays on the table`, () => {
    for (const { piece, x, y, wide, tall, turn } of figure) {
      const angle = (turn * Math.PI) / 180;
      const halfWide = (Math.abs(wide * Math.cos(angle)) + Math.abs(tall * Math.sin(angle))) / 2;
      const halfTall = (Math.abs(wide * Math.sin(angle)) + Math.abs(tall * Math.cos(angle))) / 2;
      const middle = { x: x + wide / 2, y: y + tall / 2 };
      assert.ok(middle.x - halfWide >= 0 && middle.x + halfWide <= TABLE.wide, `${piece} leaves the table sideways`);
      assert.ok(middle.y - halfTall >= 0 && middle.y + halfTall <= TABLE.tall, `${piece} leaves the table up or down`);
    }
  });
}
