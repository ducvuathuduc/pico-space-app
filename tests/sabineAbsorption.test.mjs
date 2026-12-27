import test from 'node:test'; import assert from 'node:assert/strict';
import { rt60Sabine, requiredAbsorption, absorptionArea } from '../src/core/sabineAbsorption.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('sabineAbsorption', () => {
  approx(rt60Sabine(100, 20), 0.805, 0.001);
  approx(requiredAbsorption(100, 0.5), 32.2, 0.01);
  approx(absorptionArea([[10, 0.5], [20, 0.1]]), 7, 1e-9);
  assert.throws(() => rt60Sabine(100, 0), RangeError);
});
