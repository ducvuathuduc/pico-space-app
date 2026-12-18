import test from 'node:test'; import assert from 'node:assert/strict';
import { contrastRatio, meetsAA, bestTextOn } from '../src/core/contrast.js';
test('black on white is 21:1 and passes AA', () => {
  assert.ok(Math.abs(contrastRatio([0,0,0],[255,255,255]) - 21) < 0.01);
  assert.equal(meetsAA([0,0,0],[255,255,255]), true);
  assert.equal(meetsAA([200,200,200],[255,255,255]), false);
});
test('bestTextOn picks readable side', () => {
  assert.deepEqual(bestTextOn([255,255,255]), [0,0,0]);
  assert.deepEqual(bestTextOn([10,10,10]), [255,255,255]);
});
