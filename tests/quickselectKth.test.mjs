import test from 'node:test'; import assert from 'node:assert/strict';
import { kthSmallest, medianQuickselect } from '../src/core/quickselectKth.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('quickselectKth', () => {
const xs = [7, 2, 9, 4, 1, 8];
assert.equal(kthSmallest(xs, 0), 1);
assert.equal(kthSmallest(xs, 5), 9);
assert.equal(kthSmallest(xs, 2), 4);
assert.deepEqual(xs, [7, 2, 9, 4, 1, 8]);
approx(medianQuickselect([3, 1, 2]), 2);
approx(medianQuickselect([4, 1, 3, 2]), 2.5);
assert.throws(() => kthSmallest(xs, 6), RangeError);
});
