import test from 'node:test'; import assert from 'node:assert/strict';
import { operations, timeSeconds, growthFactor } from '../src/core/bigOEstimate.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bigOEstimate', () => {
  approx(operations('nlogn', 1024), 10240, 1e-9);
  approx(operations('quadratic', 100), 10000, 1e-9);
  approx(timeSeconds('quadratic', 10000), 1, 1e-9);
  approx(growthFactor('quadratic', 100), 4, 1e-9);
  approx(growthFactor('linear', 100), 2, 1e-9);
  assert.throws(() => operations('bogus', 10), RangeError);
});
