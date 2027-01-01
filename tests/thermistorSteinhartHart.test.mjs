import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { thermistorResistanceBetaOhm, thermistorTempBetaK, steinhartHartTempK } from '../src/core/thermistorSteinhartHart.js';
test('thermistorSteinhartHart', () => {
approx(thermistorResistanceBetaOhm(273.15),33619,60);
approx(thermistorTempBetaK(33619),273.15,0.5);
approx(steinhartHartTempK(10000),298.15,0.5);
});
