import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fold } from './crease.ts';

test('a crease at the far corner leaves the sheet flat', () => {
  const { front } = fold(200, 100, 300);
  assert.equal(front, 'polygon(0px 0px,200px 0px,200px 100px,0px 100px)');
});

test('a small fold cuts one corner off and lays it back on the sheet', () => {
  const { front, back } = fold(200, 100, 280);
  assert.equal(front, 'polygon(0px 0px,200px 0px,200px 80px,180px 100px,0px 100px)');
  assert.equal(back, 'polygon(200px 80px,180px 80px,180px 100px)');
});

test('the dark back stays hidden until the sheet has been measured', () => {
  assert.equal(fold(0, 0, 96).back, 'polygon(0 0)');
});
