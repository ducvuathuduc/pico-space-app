import test from 'node:test'; import assert from 'node:assert/strict';
import { lowerBound, upperBound, countOccurrences } from '../src/core/binarySearchBounds.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('binarySearchBounds', () => {
const xs = [1, 2, 2, 2, 5, 9];
assert.equal(lowerBound(xs, 2), 1);
assert.equal(upperBound(xs, 2), 4);
assert.equal(countOccurrences(xs, 2), 3);
assert.equal(countOccurrences(xs, 7), 0);
assert.equal(lowerBound(xs, 10), 6);
assert.equal(lowerBound([], 1), 0);
});
