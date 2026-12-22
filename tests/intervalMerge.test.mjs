import test from 'node:test'; import assert from 'node:assert/strict';
import { mergeIntervals, freeGaps } from '../src/core/intervalMerge.js';
test('intervalMerge merges overlaps and finds free gaps', () => {
  assert.deepEqual(mergeIntervals([[9, 10], [9.5, 11], [13, 14], [11, 12]]),
    [[9, 12], [13, 14]]);
  assert.deepEqual(freeGaps([[9, 11], [13, 14]], 8, 15, 1),
    [[8, 9], [11, 13], [14, 15]]);
  assert.deepEqual(freeGaps([[8, 15]], 8, 15), []);
});
