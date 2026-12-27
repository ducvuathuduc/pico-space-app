import test from 'node:test'; import assert from 'node:assert/strict';
import { airDensity, pressureAtAltitude, densityAtAltitude } from '../src/core/airDensity.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('airDensity', () => {
  approx(airDensity(1013.25, 15), 1.225, 0.002);
  approx(pressureAtAltitude(0), 1013.25, 0.01);
  approx(pressureAtAltitude(1000), 898.8, 1);
  approx(densityAtAltitude(8500), 0.451, 0.01);
  assert.ok(airDensity(1013.25, 35) < airDensity(1013.25, 0));
  assert.throws(() => airDensity(0, 15), RangeError);
});
