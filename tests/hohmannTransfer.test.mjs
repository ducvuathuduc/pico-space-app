import test from 'node:test'; import assert from 'node:assert/strict';
import { hohmann, EARTH_MU } from '../src/core/hohmannTransfer.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('hohmannTransfer', () => {
  const h = hohmann(EARTH_MU, 6778, 42164); // LEO -> GEO
  approx(h.dv1KmS, 2.40, 0.03);
  approx(h.dv2KmS, 1.46, 0.03);
  approx(h.totalKmS, 3.86, 0.05);
  approx(h.timeSec / 3600, 5.29, 0.1);
  assert.throws(() => hohmann(0, 6778, 42164), RangeError);
});
