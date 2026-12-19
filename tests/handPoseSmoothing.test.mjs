import test from 'node:test'; import assert from 'node:assert/strict';
import { smoothConfidence, poseUsable } from '../src/core/handPoseSmoothing.js';
test('smooths toward sample and clamps', () => {
  assert.equal(smoothConfidence(0, 1, 0.5), 0.5);
  assert.equal(smoothConfidence(0.5, 2, 1), 1);
  assert.equal(poseUsable(0.6), true); assert.equal(poseUsable(0.59), false);
});
