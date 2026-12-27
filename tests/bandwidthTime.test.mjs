import test from 'node:test'; import assert from 'node:assert/strict';
import { transferSeconds, bandwidthDelayProductBytes, requiredBitsPerSecond, throughputBytesPerSecond } from '../src/core/bandwidthTime.js';
const approx = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('bandwidthTime', () => {
  approx(transferSeconds(1e9, 1e9), 8);
  approx(bandwidthDelayProductBytes(1e9, 0.05), 6.25e6);
  approx(requiredBitsPerSecond(1e9, 8), 1e9);
  approx(throughputBytesPerSecond(800, 4), 200);
});
