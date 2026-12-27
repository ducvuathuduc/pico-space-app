import test from 'node:test'; import assert from 'node:assert/strict';
import { hitRatio, amat, twoLevelAmat, missRate } from '../src/core/cacheAmat.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('cacheAmat', () => {
  approx(hitRatio(950, 1000), 0.95);
  approx(missRate(50, 1000), 0.05);
  approx(amat(1, 0.05, 100), 6);
  approx(twoLevelAmat(1, 0.1, 10, 0.02, 100), 2.2);
  approx(amat(1, 0, 100), 1);
});
