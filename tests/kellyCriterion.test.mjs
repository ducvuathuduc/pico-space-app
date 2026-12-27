import test from 'node:test'; import assert from 'node:assert/strict';
import { kellyFraction, halfKelly, edgePerUnit, stakeForBankroll } from '../src/core/kellyCriterion.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('kellyCriterion', () => {
  approx(kellyFraction(2, 0.6), 0.4, 1e-9);
  approx(halfKelly(2, 0.6), 0.2, 1e-9);
  approx(edgePerUnit(2, 0.6), 0.8, 1e-9);
  approx(stakeForBankroll(1000, 2, 0.6), 200, 1e-9);
  approx(kellyFraction(1, 0.4), 0, 1e-9);
  assert.throws(() => kellyFraction(2, 1), RangeError);
});
