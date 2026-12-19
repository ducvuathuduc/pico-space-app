import test from 'node:test'; import assert from 'node:assert/strict';
import { shouldSafeMode } from '../src/core/safeMode.js';
test('three recent crashes trigger safe mode', () => {
  assert.equal(shouldSafeMode([0, 1000, 2000], 3000), true);
  assert.equal(shouldSafeMode([0, 1000], 3000), false);
  assert.equal(shouldSafeMode([0, 1000, 2000], 9999999), false);
});
