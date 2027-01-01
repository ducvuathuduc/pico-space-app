import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { nyquistFrequencyHz, aliasFrequencyHz, minSampleRateHz } from '../src/core/nyquistAliasFrequency.js';
test('nyquistAliasFrequency', () => {
approx(nyquistFrequencyHz(48000),24000,1e-9);
approx(aliasFrequencyHz(30000,48000),18000,1e-9);
approx(aliasFrequencyHz(50000,48000),2000,1e-9);
approx(aliasFrequencyHz(10000,48000),10000,1e-9);
approx(minSampleRateHz(20000),40000,1e-9);
});
