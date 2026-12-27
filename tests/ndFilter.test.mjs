import test from 'node:test'; import assert from 'node:assert/strict';
import { stopsFromFactor, factorFromStops, shutterWithNdSec, apertureWithNd } from '../src/core/ndFilter.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('ndFilter', () => {
  approx(stopsFromFactor(64), 6, 1e-9);
  approx(factorFromStops(10), 1024, 1e-9);
  approx(shutterWithNdSec(0.008, 64), 0.512, 1e-9);
  approx(apertureWithNd(8, 2), 4, 1e-9);
});
