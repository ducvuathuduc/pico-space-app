import test from 'node:test'; import assert from 'node:assert/strict';
import { thermalTier, shouldWarn } from '../src/core/thermalThrottle.js';
test('tiers by temperature', () => {
  assert.equal(thermalTier(36), 'high'); assert.equal(thermalTier(43), 'low');
  assert.equal(thermalTier(46), 'minimal'); assert.equal(shouldWarn(44), true);
});
