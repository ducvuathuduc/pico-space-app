import test from 'node:test'; import assert from 'node:assert/strict';
import { stallSpeedMs, msToKnots, wingLoading, approachSpeedMs } from '../src/core/stallSpeed.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('stallSpeed', () => {
  approx(stallSpeedMs(10000, 1.225, 16, 1.6), 25.26, 0.05);
  approx(msToKnots(25.26), 49.1, 0.2);
  approx(wingLoading(10000, 16), 625, 1e-9);
  approx(approachSpeedMs(10000, 1.225, 16, 1.6), 32.84, 0.1);
  assert.throws(() => stallSpeedMs(0, 1.225, 16, 1.6), RangeError);
});
