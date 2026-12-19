import test from 'node:test'; import assert from 'node:assert/strict';
import { eyeOffset, reachHeight } from '../src/core/seatedMode.js';
test('offset only raises, never lowers', () => {
  assert.equal(eyeOffset(1.2), 0.4); assert.equal(eyeOffset(1.8), 0);
  assert.equal(reachHeight(1.2), 1.6);
});
