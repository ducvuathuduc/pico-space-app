import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { beatFrequencyHz, carrierFrequencyHz, beatPeriodS } from '../src/core/beatFrequency.js';
test('beatFrequency', () => {
approx(beatFrequencyHz(440,442),2,1e-12);
approx(carrierFrequencyHz(440,442),441,1e-12);
approx(beatPeriodS(440,442),0.5,1e-12);
});
