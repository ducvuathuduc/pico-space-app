import test from 'node:test'; import assert from 'node:assert/strict';
import { expectedValue, outcomeVariance, outcomeStdDev, probabilitySum } from '../src/core/expectedValue.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('expectedValue', () => {
  const o = [[10, 0.5], [-5, 0.5]];
  approx(expectedValue(o), 2.5, 1e-9);
  approx(outcomeVariance(o), 56.25, 1e-9);
  approx(outcomeStdDev(o), 7.5, 1e-9);
  approx(probabilitySum(o), 1, 1e-9);
  approx(expectedValue([[6, 1 / 6], [0, 5 / 6]]), 1, 1e-9);
});
