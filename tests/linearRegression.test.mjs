import test from 'node:test'; import assert from 'node:assert/strict';
import { linearRegression } from '../src/core/linearRegression.js';
test('linearRegression fits perfect and noisy lines', () => {
  const perfect = linearRegression([[0, 1], [1, 3], [2, 5], [3, 7]]);
  assert.equal(perfect.slope, 2); assert.equal(perfect.intercept, 1);
  assert.equal(perfect.r2, 1); assert.equal(perfect.predict(10), 21);
  const flat = linearRegression([[2, 5], [2, 7]]);
  assert.equal(flat.slope, 0); assert.equal(flat.predict(99), 6);
});
