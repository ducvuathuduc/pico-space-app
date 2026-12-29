import test from 'node:test'; import assert from 'node:assert/strict';
import { createSegmentTree } from '../src/core/segmentTree.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('segmentTree', () => {
const st = createSegmentTree([5, 2, 8, 1, 9, 3]);
assert.equal(st.rangeSum(0, 5), 28);
assert.equal(st.rangeSum(1, 3), 11);
assert.equal(st.rangeMin(0, 5), 1);
assert.equal(st.rangeMin(4, 5), 3);
st.update(3, 10);
assert.equal(st.rangeMin(0, 5), 2);
assert.equal(st.rangeSum(0, 5), 37);
});
