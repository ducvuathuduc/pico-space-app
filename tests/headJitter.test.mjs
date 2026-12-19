import test from 'node:test'; import assert from 'node:assert/strict';
import { rmsJitter, trackingStable } from '../src/core/headJitter.js';
test('rms jitter', () => {
  assert.equal(rmsJitter([10, 10, 10]), 0);
  assert.equal(rmsJitter([9, 11]), 1);
  assert.equal(trackingStable([9, 11]), false);
});
