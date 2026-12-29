import test from 'node:test'; import assert from 'node:assert/strict';
import { bellmanFord } from '../src/core/bellmanFord.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bellmanFord', () => {
const r = bellmanFord(4, [[0,1,5],[0,2,2],[2,1,-1],[1,3,3],[2,3,7]], 0);
assert.deepEqual(r.dist, [0, 1, 2, 4]);
assert.equal(r.hasNegativeCycle, false);
const neg = bellmanFord(2, [[0,1,1],[1,0,-3]], 0);
assert.equal(neg.hasNegativeCycle, true);
assert.equal(bellmanFord(3, [[0,1,1]], 0).dist[2], Infinity);
});
