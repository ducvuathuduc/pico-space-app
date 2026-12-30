import test from 'node:test'; import assert from 'node:assert/strict';
import { saturationVapourPressureKpa, humidityRatio, moistAirEnthalpyKjKg } from '../src/core/humidityRatio.js';
const approx=(a,b,e)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('humidityRatio', () => {
approx(saturationVapourPressureKpa(25),3.17,0.03);
approx(humidityRatio(25,50),0.0099,0.0005);
approx(humidityRatio(25,0),0,1e-12);
approx(moistAirEnthalpyKjKg(25,0.01),50.6,0.2);
});
