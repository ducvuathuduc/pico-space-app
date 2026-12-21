import test from 'node:test'; import assert from 'node:assert/strict';
import { fogFactor, transmittance, visibilityDistance } from '../src/core/fogVisibility.js';
test('fogVisibility ramps between near/far and inverts transmittance', () => {
  assert.equal(fogFactor(5,10,30),0);
  assert.equal(fogFactor(20,10,30),0.5);
  assert.equal(fogFactor(99,10,30),1);
  assert.ok(Math.abs(transmittance(10,0.1)-Math.exp(-1))<1e-9);
  assert.ok(Math.abs(transmittance(visibilityDistance(0.05),0.05)-0.02)<1e-9);
  assert.equal(visibilityDistance(0),Infinity);
  assert.throws(()=>fogFactor(1,10,10),RangeError);
});
