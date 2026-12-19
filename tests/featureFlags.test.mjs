import test from 'node:test'; import assert from 'node:assert/strict';
import { bucket, flagEnabled } from '../src/core/featureFlags.js';
test('stable bucket, rollout bounds', () => {
  assert.equal(bucket('u1', 'tour'), bucket('u1', 'tour'));
  assert.equal(flagEnabled('u1', 'tour', 100), true);
  assert.equal(flagEnabled('u1', 'tour', 0), false);
});
