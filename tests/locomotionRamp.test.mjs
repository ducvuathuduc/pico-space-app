import test from 'node:test'; import assert from 'node:assert/strict';
import { rampSpeed, stoppingDistance } from '../src/core/locomotionRamp.js';
test('ramp clamps at target', () => {
  assert.equal(rampSpeed(0, 2, 1, 0.5), 0.5);
  assert.equal(rampSpeed(1.9, 2, 1, 0.5), 2);
  assert.equal(stoppingDistance(2, 1), 2);
});
