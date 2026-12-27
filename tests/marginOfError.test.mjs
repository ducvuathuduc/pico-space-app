import test from 'node:test'; import assert from 'node:assert/strict';
import { marginOfError, confidenceInterval, requiredSample } from '../src/core/marginOfError.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('marginOfError', () => {
  approx(marginOfError(0.5, 1000), 0.031, 0.001);
  const ci = confidenceInterval(0.5, 1000);
  approx(ci.low, 0.469, 0.001); approx(ci.high, 0.531, 0.001);
  assert.equal(requiredSample(0.03), 1068);
  assert.ok(marginOfError(0.5, 4000) < marginOfError(0.5, 1000));
});
