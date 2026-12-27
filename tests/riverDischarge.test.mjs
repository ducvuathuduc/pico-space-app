import test from 'node:test'; import assert from 'node:assert/strict';
import { discharge, manningVelocity, trapezoidArea, meanVelocity } from '../src/core/riverDischarge.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('riverDischarge', () => {
  approx(discharge(50, 1.2), 60);
  approx(manningVelocity(0.03, 2, 0.001), 1.67);
  approx(trapezoidArea(10, 2, 1.5), 26);
  approx(meanVelocity(60, 50), 1.2);
  assert.throws(() => discharge(0, 1), RangeError);
});
