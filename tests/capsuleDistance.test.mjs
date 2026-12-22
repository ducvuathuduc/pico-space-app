import test from 'node:test'; import assert from 'node:assert/strict';
import { capsuleSignedDistance } from '../src/core/capsuleDistance.js';
test('capsuleSignedDistance signs inside vs outside', () => {
  const out = capsuleSignedDistance([3, 1, 0], [0, 0, 0], [0, 2, 0], 1);
  assert.equal(out.signedDistance, 2); assert.equal(out.inside, false);
  const inn = capsuleSignedDistance([0, 1, 0], [0, 0, 0], [0, 2, 0], 1);
  assert.equal(inn.signedDistance, -1); assert.equal(inn.inside, true);
  assert.equal(inn.axisT, 0.5);
  const cap = capsuleSignedDistance([0, 5, 0], [0, 0, 0], [0, 2, 0], 1);
  assert.equal(cap.signedDistance, 2); assert.equal(cap.axisT, 1);
});
