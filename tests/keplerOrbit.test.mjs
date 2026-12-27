import test from 'node:test'; import assert from 'node:assert/strict';
import { orbitalPeriodYears, orbitalVelocityKmS, synodicPeriodDays, semiMajorAuFromPeriodYears } from '../src/core/keplerOrbit.js';
const approx = (a, b, e = 1e-3) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('keplerOrbit', () => {
  approx(orbitalPeriodYears(1), 1);
  approx(orbitalPeriodYears(5.2), 11.857, 0.01);
  approx(orbitalVelocityKmS(1), 29.78);
  approx(orbitalVelocityKmS(4), 14.89);
  approx(synodicPeriodDays(365.25, 687), 779.9, 1);
  approx(semiMajorAuFromPeriodYears(orbitalPeriodYears(5.2)), 5.2, 1e-9);
  assert.throws(() => orbitalPeriodYears(0), RangeError);
});
