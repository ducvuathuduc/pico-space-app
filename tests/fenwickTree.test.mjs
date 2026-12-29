import test from 'node:test'; import assert from 'node:assert/strict';
import { createFenwick, fenwickFromArray } from '../src/core/fenwickTree.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('fenwickTree', () => {
const f = fenwickFromArray([1, 2, 3, 4, 5]);
assert.equal(f.prefixSum(0), 1);
assert.equal(f.prefixSum(4), 15);
assert.equal(f.rangeSum(1, 3), 9);
f.add(2, 10);
assert.equal(f.rangeSum(1, 3), 19);
assert.equal(f.total(), 25);
assert.equal(createFenwick(3).total(), 0);
});
