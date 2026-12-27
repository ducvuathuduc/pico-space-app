import test from 'node:test'; import assert from 'node:assert/strict';
import { futureCost, realValue, purchasingPowerLoss, doublingYears } from '../src/core/inflationAdjust.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('inflationAdjust', () => {
  approx(futureCost(100, 0.03, 10), 134.39, 0.05);
  approx(realValue(100, 0.03, 10), 74.41, 0.05);
  approx(purchasingPowerLoss(0.03, 10), 0.2559, 0.001);
  approx(doublingYears(0.03), 23.45, 0.05);
});
