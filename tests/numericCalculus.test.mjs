import test from 'node:test'; import assert from 'node:assert/strict';
import { derivative, trapezoidalIntegral, simpsonIntegral } from '../src/core/numericCalculus.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('numericCalculus', () => {
  approx(derivative((x) => x * x, 3), 6, 1e-6);
  approx(derivative(Math.sin, 0), 1, 1e-6);
  approx(trapezoidalIntegral(Math.sin, 0, Math.PI, 10000), 2, 1e-6);
  approx(simpsonIntegral((x) => x * x, 0, 3, 100), 9, 1e-9);
  approx(simpsonIntegral(Math.sin, 0, Math.PI, 100), 2, 1e-7);
  assert.throws(() => simpsonIntegral(Math.sin, 0, 1, 99), RangeError);
});
