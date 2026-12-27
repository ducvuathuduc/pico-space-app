import test from 'node:test'; import assert from 'node:assert/strict';
import { rotationalLatencyMs, transferTimeMs, accessTimeMs, randomIops } from '../src/core/diskLatency.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('diskLatency', () => {
  approx(rotationalLatencyMs(7200), 4.167);
  approx(rotationalLatencyMs(15000), 2);
  approx(transferTimeMs(10, 100), 100);
  approx(accessTimeMs(8, 7200, 10, 100), 112.167);
  approx(randomIops(10), 100);
  assert.throws(() => rotationalLatencyMs(0), RangeError);
});
