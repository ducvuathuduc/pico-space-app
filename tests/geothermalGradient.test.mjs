import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { temperatureAtDepthC, depthForTemperatureKm } from '../src/core/geothermalGradient.js';
test('geothermalGradient', () => {
// Typical continental gradient 25 C/km.
approx(temperatureAtDepthC(15,25,2),65,1e-12);
approx(depthForTemperatureKm(15,25,150),5.4,1e-12);
approx(temperatureAtDepthC(15,25,0),15,1e-12);
});
