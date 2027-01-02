import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { HBAR, minPositionUncertainty, minMomentumUncertainty } from '../src/core/heisenbergUncertainty.js';
test('heisenbergUncertainty', () => {
approx(minPositionUncertainty(1e-24),5.272859085e-11,1e-9);
approx(minMomentumUncertainty(1e-10),5.272859085e-25,1e-9);
});
