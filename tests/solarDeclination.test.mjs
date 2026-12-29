import test from 'node:test'; import assert from 'node:assert/strict';
import { solarDeclinationDeg, equationOfTimeMinutes, dayLengthHours } from '../src/core/solarDeclination.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('solarDeclination', () => {
approx(solarDeclinationDeg(355), -23.44, 0.1);
approx(solarDeclinationDeg(172), 23.44, 0.1);
approx(solarDeclinationDeg(80), 0, 1.5);
assert.ok(Math.abs(equationOfTimeMinutes(42)) > 10);
approx(dayLengthHours(0, 80), 12, 0.1);
assert.ok(dayLengthHours(51.5, 172) > 16);
assert.ok(dayLengthHours(51.5, 355) < 8);
});
