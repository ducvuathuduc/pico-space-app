import test from 'node:test'; import assert from 'node:assert/strict';
import { applyTriggerCurve } from '../src/core/triggerCurve.js';
test('triggerCurve remaps deadzone/saturation and shapes response', () => {
  const opts = { deadzone: 0.1, saturation: 0.9 };
  assert.equal(applyTriggerCurve(0.05, opts), 0);
  assert.equal(applyTriggerCurve(0.95, opts), 1);
  assert.equal(applyTriggerCurve(0.5, opts), 0.5);
  assert.equal(applyTriggerCurve(0.5, { ...opts, curve: 'quadratic' }), 0.25);
  assert.ok(Math.abs(applyTriggerCurve(0.5, { ...opts, curve: 'sqrt' }) - Math.SQRT1_2) < 1e-12);
  assert.throws(() => applyTriggerCurve(0.5, { curve: 'nope' }));
});
