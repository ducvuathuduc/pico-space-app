import test from 'node:test'; import assert from 'node:assert/strict';
import { rhumbDistanceKm, rhumbBearingDeg } from '../src/core/rhumbLine.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('rhumbLine', () => {
approx(rhumbDistanceKm(0, 0, 0, 1), 111.195, 0.01);
approx(rhumbDistanceKm(0, 0, 1, 0), 111.195, 0.01);
approx(rhumbBearingDeg(0, 0, 0, 1), 90, 0.01);
approx(rhumbBearingDeg(0, 0, 1, 0), 0, 0.01);
approx(rhumbBearingDeg(0, 0, -1, 0), 180, 0.01);
});
