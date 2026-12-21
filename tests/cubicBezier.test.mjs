import test from 'node:test'; import assert from 'node:assert/strict';
import { cubicBezierPoint, cubicBezierTangent } from '../src/core/cubicBezier.js';
test('cubicBezier hits endpoints, midpoint and clamps t', () => {
  const p=[[0,0,0],[0,2,0],[2,2,0],[2,0,0]];
  assert.deepEqual(cubicBezierPoint(...p,0),[0,0,0]);
  assert.deepEqual(cubicBezierPoint(...p,1),[2,0,0]);
  assert.deepEqual(cubicBezierPoint(...p,-5),[0,0,0]);
  const mid=cubicBezierPoint(...p,0.5);
  assert.ok(Math.abs(mid[0]-1)<1e-9 && Math.abs(mid[1]-1.5)<1e-9);
  const tan=cubicBezierTangent(...p,0);
  assert.deepEqual(tan,[0,6,0]);
});
