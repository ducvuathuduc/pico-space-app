import test from 'node:test'; import assert from 'node:assert/strict';
import { fluxRatio, distanceModulus, absoluteMagnitude, apparentMagnitude, distanceFromModulus } from '../src/core/starMagnitude.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('starMagnitude', () => {
  approx(fluxRatio(0, 5), 100, 0.01);
  approx(distanceModulus(100), 5, 1e-9);
  approx(absoluteMagnitude(10, 100), 5, 1e-9);
  approx(apparentMagnitude(5, 100), 10, 1e-9);
  approx(distanceFromModulus(5), 100, 1e-9);
});
