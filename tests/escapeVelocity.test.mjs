import test from 'node:test'; import assert from 'node:assert/strict';
import { surfaceGravity, escapeVelocityKmS, circularOrbitVelocityKmS } from '../src/core/escapeVelocity.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('escapeVelocity', () => {
  const earthM = 5.972e24, earthR = 6.371e6;
  approx(surfaceGravity(earthM, earthR), 9.82);
  approx(escapeVelocityKmS(earthM, earthR), 11.19);
  approx(circularOrbitVelocityKmS(earthM, earthR), 7.91);
  approx(escapeVelocityKmS(earthM, earthR) / circularOrbitVelocityKmS(earthM, earthR), Math.SQRT2, 1e-9);
  assert.throws(() => escapeVelocityKmS(0, earthR), RangeError);
});
