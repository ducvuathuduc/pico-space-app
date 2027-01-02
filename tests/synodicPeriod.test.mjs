import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { synodicPeriod, synodicFrequency } from '../src/core/synodicPeriod.js';
test('synodicPeriod', () => {
approx(synodicPeriod(365.25,687),779.8811188811189,1e-9);
approx(synodicFrequency(10,15),0.03333333333333334,1e-9);
});
