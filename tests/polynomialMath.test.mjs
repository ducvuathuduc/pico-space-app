import test from 'node:test'; import assert from 'node:assert/strict';
import { evaluate, degree, derivative, add } from '../src/core/polynomialMath.js';
test('polynomialMath', () => {
  assert.equal(evaluate([2, -3, 1], 2), 3);
  assert.equal(evaluate([1, 0, 0], 3), 9);
  assert.equal(degree([2, -3, 1]), 2);
  assert.equal(degree([0, 5]), 0);
  assert.deepEqual(derivative([2, -3, 1]), [4, -3]);
  assert.deepEqual(derivative([7]), [0]);
  assert.deepEqual(add([1, 2], [3]), [1, 5]);
  assert.deepEqual(add([1, 0, 1], [2, 3]), [1, 2, 4]);
});
