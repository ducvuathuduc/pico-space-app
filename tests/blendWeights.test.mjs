import test from 'node:test'; import assert from 'node:assert/strict';
import { normalizeWeights, crossfade } from '../src/core/blendWeights.js';
test('weights sum to one', () => {
  assert.deepEqual(normalizeWeights([1, 3]), [0.25, 0.75]);
  assert.deepEqual(normalizeWeights([0, 0]), [0, 0]);
  assert.deepEqual(crossfade(0.3), [0.7, 0.3]);
});
