import test from 'node:test'; import assert from 'node:assert/strict';
import { schwarzschildRadiusM, photonSphereM, iscoM, EARTH_MASS_KG, SUN_MASS_KG } from '../src/core/schwarzschildRadius.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('schwarzschildRadius', () => {
  approx(schwarzschildRadiusM(EARTH_MASS_KG), 0.00887, 0.0002);
  approx(schwarzschildRadiusM(SUN_MASS_KG), 2953, 10);
  approx(photonSphereM(SUN_MASS_KG), 4430, 20);
  approx(iscoM(SUN_MASS_KG), 8860, 40);
});
