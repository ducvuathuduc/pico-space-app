import test from 'node:test'; import assert from 'node:assert/strict';
import { sampleGradient } from '../src/core/gradientStops.js';
test('gradientStops interpolates and clamps outside the range', () => {
  const stops = [
    { at: 0, color: [0, 0, 0] },
    { at: 0.5, color: [1, 0, 0] },
    { at: 1, color: [1, 1, 1] },
  ];
  assert.deepEqual(sampleGradient(stops, 0.25), [0.5, 0, 0]);
  assert.deepEqual(sampleGradient(stops, 0.75), [1, 0.5, 0.5]);
  assert.deepEqual(sampleGradient(stops, -1), [0, 0, 0]);
  assert.deepEqual(sampleGradient(stops, 2), [1, 1, 1]);
});
