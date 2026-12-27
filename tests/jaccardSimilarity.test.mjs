import test from 'node:test'; import assert from 'node:assert/strict';
import { intersectionSize, jaccardSimilarity, diceCoefficient } from '../src/core/jaccardSimilarity.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('jaccardSimilarity', () => {
  assert.equal(intersectionSize([1, 2, 3], [2, 3, 4]), 2);
  approx(jaccardSimilarity([1, 2, 3], [2, 3, 4]), 0.5, 1e-9);
  approx(diceCoefficient([1, 2, 3], [2, 3, 4]), 2 / 3, 1e-9);
  approx(jaccardSimilarity([], []), 1, 1e-9);
  approx(jaccardSimilarity([1], [2]), 0, 1e-9);
});
