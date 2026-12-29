import test from 'node:test'; import assert from 'node:assert/strict';
import { bm25Idf, bm25Score } from '../src/core/bm25Score.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bm25Score', () => {
approx(bm25Idf(10, 100), 2.2637, 1e-4);
approx(bm25Score(0, 100, 100, 10, 100), 0);
assert.ok(bm25Score(3, 100, 100, 10, 100) > bm25Score(1, 100, 100, 10, 100));
assert.ok(bm25Score(2, 50, 100, 10, 100) > bm25Score(2, 200, 100, 10, 100));
// Saturation: doubling tf from 10 to 20 adds far less than doubling the score.
assert.ok(bm25Score(20, 100, 100, 10, 100) < 1.2 * bm25Score(10, 100, 100, 10, 100));
});
