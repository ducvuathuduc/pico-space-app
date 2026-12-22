import test from 'node:test'; import assert from 'node:assert/strict';
import { sabineRt60, requiredAbsorption, totalAbsorption } from '../src/core/reverbRt60.js';
test('reverbRt60 follows the Sabine relation', () => {
  const surfaces = [{ areaM2: 50, absorption: 0.2 }];
  assert.equal(totalAbsorption(surfaces), 10);
  assert.ok(Math.abs(sabineRt60(100, surfaces) - 1.61) < 1e-12);
  assert.ok(Math.abs(requiredAbsorption(100, 1.61) - 10) < 1e-9);
  assert.equal(sabineRt60(100, []), Infinity);
});
