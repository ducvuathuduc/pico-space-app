import test from 'node:test'; import assert from 'node:assert/strict';
import { lcResonantHz, seriesQ, bandwidthHz, characteristicImpedanceOhm } from '../src/core/lcResonance.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('lcResonance', () => {
// L=10 uH, C=100 pF -> f0 about 5.033 MHz.
approx(lcResonantHz(10e-6,100e-12),5.033e6,5000);
approx(characteristicImpedanceOhm(10e-6,100e-12),316.23,0.1);
approx(seriesQ(10e-6,100e-12,10),31.623,0.01);
approx(bandwidthHz(1000000,50),20000);
});
