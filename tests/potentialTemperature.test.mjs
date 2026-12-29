import test from 'node:test'; import assert from 'node:assert/strict';
import { potentialTemperatureK, virtualTemperatureK, dryAdiabaticTempC } from '../src/core/potentialTemperature.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('potentialTemperature', () => {
approx(potentialTemperatureK(300, 1000), 300);
approx(potentialTemperatureK(300, 500), 365.7, 0.5);
assert.ok(potentialTemperatureK(280, 850) > 280);
approx(virtualTemperatureK(300, 0.01), 301.83, 0.01);
approx(dryAdiabaticTempC(30, 1000), 20.2, 1e-9);
});
