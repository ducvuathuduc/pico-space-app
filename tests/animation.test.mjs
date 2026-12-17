import test from 'node:test'; import assert from 'node:assert/strict';
import { motionScale, bobOffset, spinDelta, pulse } from '../src/core/animation.js';
test('reduced motion freezes bob, spin and pulse', () => {
  const s = motionScale(true); assert.equal(s, 0); assert.equal(motionScale(false), 1);
  assert.equal(bobOffset(3, 1, 0.1, s), 0); assert.equal(spinDelta(0.016, 0.5, 2, s), 0);
  assert.equal(pulse(3, 1, 1.6, 0.25, s), 1.6);
});
test('normal motion stays within amplitude bounds', () => {
  for (let t = 0; t < 20; t += 0.37) assert.ok(Math.abs(bobOffset(t, 1.2, 0.09)) <= 0.09);
  assert.ok(spinDelta(-1, 0.5, 1) === 0);
});
