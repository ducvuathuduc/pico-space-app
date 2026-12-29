import test from 'node:test'; import assert from 'node:assert/strict';
import { meanAbsoluteError, meanSquaredError, rootMeanSquaredError, rSquared } from '../src/core/regressionMetrics.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('regressionMetrics', () => {
approx(meanAbsoluteError([1, 2, 3], [1, 2, 4]), 1 / 3, 1e-12);
approx(meanSquaredError([1, 2, 3], [1, 2, 4]), 1 / 3, 1e-12);
approx(rootMeanSquaredError([0, 0], [3, 4]), Math.sqrt(12.5), 1e-12);
approx(rSquared([1, 2, 3], [1, 2, 3]), 1);
approx(rSquared([1, 2, 3], [2, 2, 2]), 0);
});
