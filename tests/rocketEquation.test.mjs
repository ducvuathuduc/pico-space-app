import test from 'node:test'; import assert from 'node:assert/strict';
import { deltaV, massRatioForDeltaV, propellantFraction } from '../src/core/rocketEquation.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('rocketEquation', () => {
  approx(deltaV(300, Math.E, 1), 2942, 1);
  approx(massRatioForDeltaV(300, 300), 1.107, 0.002);
  approx(propellantFraction(300, 300), 0.097, 0.002);
  assert.ok(deltaV(450, 10, 1) > deltaV(300, 10, 1));
  assert.throws(() => deltaV(300, 1, 2), RangeError);
});
