import test from 'node:test'; import assert from 'node:assert/strict';
import { logMeanTempDiff, heatExchangerDutyW, heatExchangerAreaM2 } from '../src/core/heatExchangerLmtd.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('heatExchangerLmtd', () => {
approx(logMeanTempDiff(50, 30), 39.15, 0.01);
approx(logMeanTempDiff(40, 40), 40);
approx(logMeanTempDiff(30, 50), logMeanTempDiff(50, 30), 1e-12);
approx(heatExchangerDutyW(500, 2, 40, 40), 40000);
approx(heatExchangerAreaM2(40000, 500, 40, 40), 2);
assert.throws(() => logMeanTempDiff(0, 30), RangeError);
});
