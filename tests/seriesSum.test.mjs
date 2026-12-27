import test from 'node:test'; import assert from 'node:assert/strict';
import { arithmeticSum, geometricSum, triangularNumber, sumOfSquares, sumOfCubes, infiniteGeometricSum } from '../src/core/seriesSum.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('seriesSum', () => {
  assert.equal(arithmeticSum(1, 100, 100), 5050);
  assert.equal(geometricSum(1, 2, 5), 31);
  assert.equal(geometricSum(3, 1, 4), 12);
  assert.equal(triangularNumber(10), 55);
  assert.equal(sumOfSquares(3), 14);
  assert.equal(sumOfCubes(3), 36);
  approx(infiniteGeometricSum(1, 0.5), 2);
  assert.throws(() => infiniteGeometricSum(1, 1), RangeError);
});
