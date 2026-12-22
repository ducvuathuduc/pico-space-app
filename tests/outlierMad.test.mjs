import test from 'node:test'; import assert from 'node:assert/strict';
import { detectOutliers } from '../src/core/outlierMad.js';
test('outlierMad flags spikes without flagging the bulk', () => {
  const r = detectOutliers([10, 11, 10, 12, 11, 10, 100]);
  assert.equal(r.median, 11); assert.equal(r.mad, 1);
  assert.deepEqual(r.outlierIndices, [6]);
  assert.deepEqual(detectOutliers([5, 5, 5, 9]).outlierIndices, [3]);
  assert.deepEqual(detectOutliers([]).outlierIndices, []);
});
