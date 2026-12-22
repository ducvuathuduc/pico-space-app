import test from 'node:test'; import assert from 'node:assert/strict';
import { histogramBins } from '../src/core/histogramBins.js';
test('histogramBins counts values with inclusive last bin', () => {
  const bins = histogramBins([0, 1, 2, 3], 2);
  assert.deepEqual(bins.map((b) => b.count), [2, 2]);
  assert.equal(bins[0].min, 0); assert.equal(bins[1].max, 3);
  assert.deepEqual(histogramBins([7, 7], 4), [{ min: 7, max: 7, count: 2 }]);
  assert.deepEqual(histogramBins([], 4), []);
});
