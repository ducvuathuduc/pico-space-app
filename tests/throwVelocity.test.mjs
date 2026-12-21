import test from 'node:test'; import assert from 'node:assert/strict';
import { estimateThrowVelocity, peakSpeed } from '../src/core/throwVelocity.js';
test('throwVelocity averages over the sample window and finds peak speed', () => {
  const s=[{t:0,pos:[0,1,0]},{t:100,pos:[0.2,1.1,0]},{t:200,pos:[0.6,1.2,0]}];
  const r=estimateThrowVelocity(s);
  assert.ok(Math.abs(r.velocity[0]-3)<1e-9 && Math.abs(r.velocity[1]-1)<1e-9);
  assert.ok(Math.abs(peakSpeed(s)-Math.hypot(4,1))<1e-9);
  assert.deepEqual(estimateThrowVelocity([]),{velocity:[0,0,0],speed:0});
  assert.equal(peakSpeed([{t:5,pos:[0,0,0]}]),0);
});
