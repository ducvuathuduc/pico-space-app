import test from 'node:test'; import assert from 'node:assert/strict';
import { twoHandDelta } from '../src/core/twoHandTransform.js';
test('twoHandTransform derives scale, rotation and travel', () => {
  const d = twoHandDelta({x:0,y:0},{x:1,y:0},{x:0,y:0},{x:0,y:2});
  assert.equal(d.scale, 2);
  assert.ok(Math.abs(d.rotation - Math.PI/2) < 1e-9);
  assert.deepEqual(d.midpointDelta, {x:-0.5, y:1});
  const clamped = twoHandDelta({x:0,y:0},{x:1,y:0},{x:0,y:0},{x:100,y:0});
  assert.equal(clamped.scale, 4);
  assert.throws(() => twoHandDelta({x:0,y:0},{x:0,y:0},{x:0,y:0},{x:1,y:0}), RangeError);
});
