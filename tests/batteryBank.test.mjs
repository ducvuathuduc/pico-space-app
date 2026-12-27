import test from 'node:test'; import assert from 'node:assert/strict';
import { seriesVoltage, parallelCapacityAh, packEnergyWh, packSummary } from '../src/core/batteryBank.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('batteryBank', () => {
  approx(seriesVoltage(4, 3.7), 14.8);
  approx(parallelCapacityAh(3, 2.6), 7.8);
  approx(packEnergyWh(14.8, 7.8), 115.44);
  const p = packSummary(4, 3, 3.7, 2.6);
  approx(p.voltage, 14.8); approx(p.capacityAh, 7.8); assert.equal(p.totalCells, 12);
});
