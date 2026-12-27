import test from 'node:test'; import assert from 'node:assert/strict';
import { abvPercent, apparentAttenuation, gravityPoints, finalGravityForAbv } from '../src/core/brewAbv.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('brewAbv', () => {
  approx(abvPercent(1.05, 1.01), 5.25, 0.01);
  approx(apparentAttenuation(1.05, 1.01), 80, 0.01);
  approx(gravityPoints(1.05), 50, 0.01);
  approx(finalGravityForAbv(1.05, 5.25), 1.01, 0.0001);
});
