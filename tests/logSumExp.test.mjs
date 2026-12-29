import test from 'node:test'; import assert from 'node:assert/strict';
import { logSumExp, logMeanExp, logAddExp } from '../src/core/logSumExp.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('logSumExp', () => {
approx(logSumExp([1000, 1000]), 1000 + Math.LN2, 1e-9);
approx(logSumExp([0]), 0);
approx(logMeanExp([0, 0]), 0);
approx(logAddExp(Math.log(3), Math.log(4)), Math.log(7), 1e-12);
});
