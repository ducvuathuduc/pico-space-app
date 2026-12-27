import test from 'node:test'; import assert from 'node:assert/strict';
import { straightLineAnnual, straightLineBookValue, decliningBookValue, accumulatedDepreciation } from '../src/core/depreciationCalc.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('depreciationCalc', () => {
  approx(straightLineAnnual(10000, 1000, 9), 1000, 1e-9);
  approx(straightLineBookValue(10000, 1000, 9, 4), 6000, 1e-9);
  approx(straightLineBookValue(10000, 1000, 9, 20), 1000, 1e-9);
  approx(decliningBookValue(10000, 0, 10, 1), 8000, 1e-9);
  approx(accumulatedDepreciation(10000, 6000), 4000, 1e-9);
});
