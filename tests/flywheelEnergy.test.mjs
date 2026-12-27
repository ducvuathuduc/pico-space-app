import test from 'node:test'; import assert from 'node:assert/strict';
import { discInertia, ringInertia, rotationalEnergyJ, rpmToRadS, radSToRpm } from '../src/core/flywheelEnergy.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('flywheelEnergy', () => {
  approx(discInertia(10, 0.3), 0.45);
  approx(ringInertia(10, 0.3), 0.9);
  approx(rotationalEnergyJ(0.45, 100), 2250);
  approx(rpmToRadS(1500), 157.08);
  approx(radSToRpm(rpmToRadS(3000)), 3000, 1e-9);
});
