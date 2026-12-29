import test from 'node:test'; import assert from 'node:assert/strict';
import { bearingL10MillionRev, bearingL10Hours } from '../src/core/bearingLifeL10.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('bearingLifeL10', () => {
approx(bearingL10MillionRev(10000, 1000), 1000);
approx(bearingL10Hours(10000, 1000, 1000), 16666.67, 0.01);
assert.ok(bearingL10MillionRev(10000, 1000, 'roller') >
  bearingL10MillionRev(10000, 1000, 'ball'));
// Halving the load multiplies ball-bearing life by 8.
approx(bearingL10MillionRev(10000, 500) / bearingL10MillionRev(10000, 1000), 8, 1e-9);
});
