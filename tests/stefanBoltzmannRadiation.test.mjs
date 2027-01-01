import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { radiantExitanceWm2, netRadiativeHeatW, equilibriumTemperatureK } from '../src/core/stefanBoltzmannRadiation.js';
test('stefanBoltzmannRadiation', () => {
approx(radiantExitanceWm2(1000),56703.74419,1e-3);
approx(netRadiativeHeatW(1000,300),56244.44386,1e-3);
approx(equilibriumTemperatureK(238.175),254.57,0.5);
});
