import test from 'node:test'; import assert from 'node:assert/strict';
import { median, medianFilterSeries } from '../src/core/medianFilter.js';
test('medianFilter removes spikes and handles even windows', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([1, 2, 3, 4]), 2.5);
  assert.deepEqual(medianFilterSeries([1, 1, 100, 1, 1], 3), [1, 1, 1, 1, 1]);
  assert.deepEqual(medianFilterSeries([5, 9], 1), [5, 9]);
});
