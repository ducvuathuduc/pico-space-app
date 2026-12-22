import test from 'node:test'; import assert from 'node:assert/strict';
import { createPid } from '../src/core/pidController.js';
test('pidController proportional, integral and output clamp', () => {
  const p = createPid({ kp: 2 });
  assert.equal(p.update(10, 4, 1), 12);
  const pi = createPid({ kp: 0, ki: 1 });
  assert.equal(pi.update(10, 0, 1), 10);
  assert.equal(pi.update(10, 0, 1), 20);
  const clamped = createPid({ kp: 100, outputMax: 5, outputMin: -5 });
  assert.equal(clamped.update(10, 0, 1), 5);
  assert.throws(() => p.update(0, 0, 0));
});
