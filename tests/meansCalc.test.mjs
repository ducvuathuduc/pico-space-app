import test from 'node:test'; import assert from 'node:assert/strict';
import { arithmeticMean, geometricMean, harmonicMean, rootMeanSquare, weightedMean } from '../src/core/meansCalc.js';
const approx = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('meansCalc', () => {
  approx(arithmeticMean([2, 4, 6]), 4);
  approx(geometricMean([2, 8]), 4);
  approx(harmonicMean([2, 4]), 2.667);
  approx(rootMeanSquare([3, 4]), 3.536);
  approx(weightedMean([10, 20], [1, 3]), 17.5);
  assert.ok(harmonicMean([2, 8]) <= geometricMean([2, 8]));
  assert.ok(geometricMean([2, 8]) <= arithmeticMean([2, 8]));
  assert.throws(() => arithmeticMean([]), RangeError);
});
