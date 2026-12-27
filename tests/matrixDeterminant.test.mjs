import test from 'node:test'; import assert from 'node:assert/strict';
import { determinant2, determinant3, trace, inverse2 } from '../src/core/matrixDeterminant.js';
test('matrixDeterminant', () => {
  assert.equal(determinant2([[1, 2], [3, 4]]), -2);
  assert.equal(determinant3([[2, 0, 0], [0, 3, 0], [0, 0, 4]]), 24);
  assert.equal(determinant3([[1, 2, 3], [4, 5, 6], [7, 8, 10]]), -3);
  assert.equal(trace([[1, 2], [3, 4]]), 5);
  assert.deepEqual(inverse2([[4, 7], [2, 6]]), [[0.6, -0.7], [-0.2, 0.4]]);
  assert.throws(() => inverse2([[1, 2], [2, 4]]), RangeError);
});
