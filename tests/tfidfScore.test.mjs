import test from 'node:test'; import assert from 'node:assert/strict';
import { inverseDocumentFrequency, termFrequency, tfidfScore } from '../src/core/tfidfScore.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('tfidfScore', () => {
approx(termFrequency(2, 10), 0.2);
approx(inverseDocumentFrequency(3, 100), 4.2288, 1e-4);
approx(tfidfScore(2, 10, 3, 100), 0.84577, 1e-4);
assert.ok(tfidfScore(2, 10, 1, 100) > tfidfScore(2, 10, 50, 100));
approx(tfidfScore(0, 10, 3, 100), 0);
});
