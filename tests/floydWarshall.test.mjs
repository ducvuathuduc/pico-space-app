import test from 'node:test'; import assert from 'node:assert/strict';
import { floydWarshall, hasNegativeCycleMatrix } from '../src/core/floydWarshall.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('floydWarshall', () => {
const I = Infinity;
const d = floydWarshall([[0, 3, I], [I, 0, 1], [4, I, 0]]);
assert.deepEqual(d, [[0, 3, 4], [5, 0, 1], [4, 7, 0]]);
assert.equal(hasNegativeCycleMatrix([[0, 1], [-3, 0]]), true);
assert.equal(hasNegativeCycleMatrix([[0, 1], [1, 0]]), false);
});
