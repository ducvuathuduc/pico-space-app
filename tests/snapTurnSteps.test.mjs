import test from 'node:test'; import assert from 'node:assert/strict';
import { snapSteps } from '../src/core/snapTurnSteps.js';
test('shortest snap path', () => {
  assert.deepEqual(snapSteps(0, 90), { steps: 3, finalDeg: 90 });
  assert.deepEqual(snapSteps(350, 20), { steps: 1, finalDeg: 20 });
  assert.deepEqual(snapSteps(0, 270), { steps: -3, finalDeg: 270 });
});
