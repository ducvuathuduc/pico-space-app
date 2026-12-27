import test from 'node:test'; import assert from 'node:assert/strict';
import { harvestLitres, annualHarvestLitres, tankDays, roofForTarget } from '../src/core/rainHarvest.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('rainHarvest', () => {
  approx(harvestLitres(100, 10), 850, 1e-9);
  approx(annualHarvestLitres(100, 1500), 127500, 1e-9);
  approx(tankDays(1000, 50), 20, 1e-9);
  approx(roofForTarget(850, 10), 100, 1e-9);
});
