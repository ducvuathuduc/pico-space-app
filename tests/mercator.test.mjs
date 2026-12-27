import test from 'node:test'; import assert from 'node:assert/strict';
import { MAX_LATITUDE, clampLatitude, mercatorY, latitudeFromMercatorY, scaleFactor } from '../src/core/mercator.js';
const approx = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('mercator', () => {
  approx(mercatorY(0), 0, 1e-12);
  approx(mercatorY(45), 0.88137);
  approx(latitudeFromMercatorY(mercatorY(45)), 45, 1e-9);
  approx(latitudeFromMercatorY(mercatorY(-33.86)), -33.86, 1e-9);
  approx(scaleFactor(60), 2);
  approx(scaleFactor(0), 1);
  assert.equal(clampLatitude(90), MAX_LATITUDE);
});
