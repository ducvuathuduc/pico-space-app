import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { genotypeFrequencies, alleleFrequency, carrierFrequency } from '../src/core/hardyWeinberg.js';
test('hardyWeinberg', () => {
const g=genotypeFrequencies(0.6);
approx(g.AA,0.36,1e-12); approx(g.Aa,0.48,1e-12); approx(g.aa,0.16,1e-12);
approx(alleleFrequency(36,48,16),0.6,1e-12);
approx(carrierFrequency(0.6),0.48,1e-12);
});
