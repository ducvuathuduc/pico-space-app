import test from 'node:test'; import assert from 'node:assert/strict';
import { energyJoules, energyRatio, tntEquivalentTonnes, magnitudeFromEnergyJoules } from '../src/core/earthquakeEnergy.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('earthquakeEnergy', () => {
  approx(energyJoules(6), 6.31e13, 1e11);
  approx(energyRatio(7, 5), 1000, 1e-9);
  approx(energyRatio(6, 5), 31.62, 0.01);
  approx(tntEquivalentTonnes(6), 15082, 50);
  approx(magnitudeFromEnergyJoules(energyJoules(7.5)), 7.5, 1e-9);
  assert.throws(() => magnitudeFromEnergyJoules(0), RangeError);
});
