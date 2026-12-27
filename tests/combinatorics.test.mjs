import test from 'node:test'; import assert from 'node:assert/strict';
import { factorial, permutations, combinations, combinationsWithRepetition } from '../src/core/combinatorics.js';
test('combinatorics', () => {
  assert.equal(factorial(0), 1);
  assert.equal(factorial(5), 120);
  assert.equal(permutations(5, 2), 20);
  assert.equal(permutations(5, 0), 1);
  assert.equal(combinations(5, 2), 10);
  assert.equal(combinations(52, 5), 2598960);
  assert.equal(combinations(3, 5), 0);
  assert.equal(combinationsWithRepetition(5, 2), 15);
  assert.throws(() => factorial(-1), RangeError);
});
