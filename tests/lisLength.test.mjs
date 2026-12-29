import test from 'node:test'; import assert from 'node:assert/strict';
import { lisLength, lndsLength } from '../src/core/lisLength.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('lisLength', () => {
assert.equal(lisLength([10, 9, 2, 5, 3, 7, 101, 18]), 4);
assert.equal(lisLength([5, 4, 3, 2, 1]), 1);
assert.equal(lisLength([]), 0);
assert.equal(lisLength([1, 2, 2, 3]), 3);
assert.equal(lndsLength([1, 2, 2, 3]), 4);
});
