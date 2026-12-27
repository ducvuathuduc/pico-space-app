import test from 'node:test'; import assert from 'node:assert/strict';
import { currentYield, approxYtm, premiumDiscount, couponPayment } from '../src/core/bondYield.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bondYield', () => {
  approx(currentYield(50, 950), 0.05263, 0.0001);
  approx(approxYtm(50, 1000, 950, 10), 0.05641, 0.0001);
  approx(premiumDiscount(1000, 950), -0.05, 1e-9);
  approx(couponPayment(1000, 0.05), 25, 1e-9);
});
