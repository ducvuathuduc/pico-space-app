import test from 'node:test'; import assert from 'node:assert/strict';
import { disparityPx, depthFromDisparity, vergenceDeg } from '../src/core/stereoDisparity.js';
test('stereoDisparity inverts and vergence shrinks with depth', () => {
  assert.equal(disparityPx(1000, 0.064, 2), 32);
  assert.equal(depthFromDisparity(1000, 0.064, 32), 2);
  assert.ok(Math.abs(vergenceDeg(0.064, 2) - 1.833) < 0.01);
  assert.ok(vergenceDeg(0.064, 0.5) > vergenceDeg(0.064, 4));
  assert.equal(disparityPx(1000, 0.064, 0), Infinity);
});
