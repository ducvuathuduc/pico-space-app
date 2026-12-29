import test from 'node:test'; import assert from 'node:assert/strict';
import { countInversions, isSortedAscending } from '../src/core/countInversions.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('countInversions', () => {
assert.equal(countInversions([1, 2, 3, 4]), 0);
assert.equal(countInversions([4, 3, 2, 1]), 6);
assert.equal(countInversions([3, 1, 2]), 2);
assert.equal(countInversions([2, 2, 1]), 2);
assert.equal(isSortedAscending([1, 2, 2, 9]), true);
assert.equal(isSortedAscending([1, 3, 2]), false);
});
