import test from 'node:test'; import assert from 'node:assert/strict';
import { destinationPoint, initialBearingDeg } from '../src/core/geoDestination.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('geoDestination', () => {
  const east = destinationPoint(0, 0, 90, 111.195);
  approx(east.lat, 0, 0.01); approx(east.lon, 1, 0.01);
  const north = destinationPoint(0, 0, 0, 111.195);
  approx(north.lat, 1, 0.01); approx(north.lon, 0, 0.01);
  approx(initialBearingDeg(0, 0, 0, 1), 90, 0.01);
  approx(initialBearingDeg(0, 0, 1, 0), 0, 0.01);
});
