import test from 'node:test'; import assert from 'node:assert/strict';
import { sampleSizePerGroup, totalSampleSize, daysToRun } from '../src/core/abTestSample.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('abTestSample', () => {
  assert.equal(sampleSizePerGroup(0.1, 0.02), 3528);
  assert.equal(totalSampleSize(0.1, 0.02), 7056);
  assert.equal(daysToRun(7056, 1000), 8);
  assert.ok(sampleSizePerGroup(0.1, 0.01) > sampleSizePerGroup(0.1, 0.02));
  assert.throws(() => sampleSizePerGroup(0, 0.02), RangeError);
});
