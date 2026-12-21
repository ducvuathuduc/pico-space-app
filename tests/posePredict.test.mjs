import test from 'node:test'; import assert from 'node:assert/strict';
import { predictPosition, predictYaw } from '../src/core/posePredict.js';
test('posePredict extrapolates within a clamped horizon', () => {
  assert.deepEqual(predictPosition({x:0,y:1,z:0},{x:2,y:0,z:-1},0.01), {x:0.02,y:1,z:-0.01});
  // dt clamped to 50 ms even if the caller asks for a full second.
  assert.equal(predictPosition({x:0,y:0,z:0},{x:1,y:0,z:0},1).x, 0.05);
  const withAccel = predictPosition({x:0,y:0,z:0},{x:0,y:0,z:0},0.1,{accel:{x:4,y:0,z:0},maxDt:0.1});
  assert.ok(Math.abs(withAccel.x - 0.02) < 1e-9);
  assert.ok(Math.abs(predictYaw(Math.PI-0.01, 1, 0.02) - (-Math.PI+0.01)) < 1e-9);
});
