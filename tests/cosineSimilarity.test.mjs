import test from 'node:test'; import assert from 'node:assert/strict';
import { dotProduct, magnitude, cosineSimilarity, angleBetweenDeg } from '../src/core/cosineSimilarity.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('cosineSimilarity', () => {
  approx(dotProduct([1, 2, 3], [4, 5, 6]), 32, 1e-9);
  approx(magnitude([3, 4]), 5, 1e-9);
  approx(cosineSimilarity([1, 0], [0, 1]), 0, 1e-9);
  approx(cosineSimilarity([1, 2], [2, 4]), 1, 1e-9);
  approx(angleBetweenDeg([1, 0], [0, 1]), 90, 1e-9);
});
