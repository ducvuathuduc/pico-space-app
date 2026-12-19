import test from 'node:test'; import assert from 'node:assert/strict';
import { planSteps } from '../src/core/fixedStep.js';
test('steps and remainder, capped', () => {
  assert.deepEqual(planSteps(0, 25, 10), { steps: 2, remainderMs: 5 });
  assert.deepEqual(planSteps(0, 1000, 10), { steps: 4, remainderMs: 0 });
});
