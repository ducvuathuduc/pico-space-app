import test from 'node:test'; import assert from 'node:assert/strict';
import { stressPa, strain, youngsModulusPa, safetyFactor, elongationM } from '../src/core/stressStrain.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('stressStrain', () => {
  approx(stressPa(10000, 0.001), 1e7, 1);
  approx(strain(2, 1000), 0.002, 1e-12);
  approx(youngsModulusPa(1e7, 0.002), 5e9, 1);
  approx(safetyFactor(250e6, 1e7), 25, 1e-9);
  approx(elongationM(10000, 2, 0.001, 200e9), 0.0001, 1e-9);
});
