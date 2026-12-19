import test from 'node:test'; import assert from 'node:assert/strict';
import { allocateFrameBudget, overBudget } from '../src/core/frameBudget.js';
test('weighted split sums to budget', () => {
  assert.deepEqual(allocateFrameBudget(11.1, { render: 3, physics: 1 }), { render: 8.325, physics: 2.775 });
  assert.equal(overBudget(12, 11.1), true); assert.equal(overBudget(10, 11.1), false);
});
