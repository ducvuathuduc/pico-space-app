import test from 'node:test'; import assert from 'node:assert/strict';
import { bandwidthGBs, casLatencyNs, effectiveBandwidthGBs } from '../src/core/memoryBandwidth.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('memoryBandwidth', () => {
  approx(bandwidthGBs(2, 3200), 51.2);
  approx(bandwidthGBs(1, 3200), 25.6);
  approx(bandwidthGBs(2, 5600), 89.6);
  approx(casLatencyNs(16, 3200), 10);
  approx(casLatencyNs(36, 6000), 12);
  approx(effectiveBandwidthGBs(51.2, 0.8), 40.96);
});
