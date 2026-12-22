import test from 'node:test'; import assert from 'node:assert/strict';
import { detectSteps, stepCadencePerMinute } from '../src/core/stepDetection.js';
test('stepDetection finds spaced peaks and cadence', () => {
  const series = [9, 10, 13, 10, 9, 10, 12, 10, 9, 9, 9, 9, 10, 14, 10, 9];
  assert.deepEqual(detectSteps(series, { threshold: 11, minInterval: 4 }), [2, 6, 13]);
  assert.deepEqual(detectSteps(series, { threshold: 11, minInterval: 8 }), [2, 13]);
  assert.equal(stepCadencePerMinute([0, 30, 60], 30), 60);
  assert.equal(stepCadencePerMinute([5], 30), 0);
});
