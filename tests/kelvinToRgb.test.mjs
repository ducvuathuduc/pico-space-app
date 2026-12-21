import test from 'node:test'; import assert from 'node:assert/strict';
import { kelvinToRgb } from '../src/core/kelvinToRgb.js';
test('kelvinToRgb gives warm spots and near-white daylight', () => {
  const warm = kelvinToRgb(2700);
  assert.equal(warm.r, 255); assert.ok(warm.g > 150 && warm.g < 190); assert.ok(warm.b < 120);
  const daylight = kelvinToRgb(6500);
  assert.equal(daylight.r, 255); assert.ok(daylight.g > 245); assert.ok(daylight.b > 240);
  assert.equal(kelvinToRgb(1000).b, 0);
  assert.deepEqual(kelvinToRgb(999999), kelvinToRgb(40000)); // clamped
  assert.throws(() => kelvinToRgb(NaN), RangeError);
});
