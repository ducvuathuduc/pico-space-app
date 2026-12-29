import test from 'node:test'; import assert from 'node:assert/strict';
import { fresnelZoneRadiusM, fresnelClearanceM, wavelengthM } from '../src/core/fresnelZoneRadius.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('fresnelZoneRadius', () => {
approx(wavelengthM(2.4e9), 0.1249, 0.0001);
approx(fresnelZoneRadiusM(2.4e9, 1000, 1000), 7.902, 0.01);
approx(fresnelClearanceM(2.4e9, 1000, 1000), 4.741, 0.01);
approx(fresnelZoneRadiusM(2.4e9, 1000, 1000, 4),
  2 * fresnelZoneRadiusM(2.4e9, 1000, 1000, 1), 1e-9);
});
