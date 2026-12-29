import test from 'node:test'; import assert from 'node:assert/strict';
import { kruskalMst } from '../src/core/kruskalMst.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('kruskalMst', () => {
const tri = kruskalMst(3, [[0, 1, 1], [1, 2, 2], [0, 2, 3]]);
approx(tri.totalWeight, 3);
assert.equal(tri.edges.length, 2);
assert.equal(tri.connected, true);
const split = kruskalMst(4, [[0, 1, 5]]);
assert.equal(split.connected, false);
approx(kruskalMst(4, [[0,1,1],[1,2,1],[2,3,1],[0,3,10],[0,2,5]]).totalWeight, 3);
});
