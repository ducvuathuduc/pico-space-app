import test from 'node:test'; import assert from 'node:assert/strict';
import { polygonAreaCentroid } from '../src/core/polygonCentroid.js';
test('polygonAreaCentroid handles square, triangle and winding', () => {
  const sq = polygonAreaCentroid([[0,0],[2,0],[2,2],[0,2]]);
  assert.equal(sq.area, 4); assert.deepEqual(sq.centroid, [1, 1]);
  const tri = polygonAreaCentroid([[0,0],[3,0],[0,3]]);
  assert.equal(tri.area, 4.5); assert.deepEqual(tri.centroid, [1, 1]);
  const rev = polygonAreaCentroid([[0,0],[0,2],[2,2],[2,0]]);
  assert.equal(rev.area, -4); assert.deepEqual(rev.centroid, [1, 1]);
});
