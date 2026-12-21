import test from 'node:test'; import assert from 'node:assert/strict';
import { pointInPolygon, polygonArea } from '../src/core/pointInPolygon.js';
test('pointInPolygon handles square and concave play areas', () => {
  const square=[[0,0],[2,0],[2,2],[0,2]];
  assert.equal(pointInPolygon([1,1],square),true);
  assert.equal(pointInPolygon([3,1],square),false);
  const lShape=[[0,0],[3,0],[3,1],[1,1],[1,3],[0,3]];
  assert.equal(pointInPolygon([2,2],lShape),false); // the notch
  assert.equal(pointInPolygon([0.5,2],lShape),true);
  assert.ok(Math.abs(Math.abs(polygonArea(square))-4)<1e-9);
});
