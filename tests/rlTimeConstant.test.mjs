import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { rlTimeConstant, inductorCurrentRise, inductorEnergy } from '../src/core/rlTimeConstant.js';
test('rlTimeConstant', () => {
approx(rlTimeConstant(0.1,10),0.01,1e-9);
approx(inductorCurrentRise(2,0.01,0.01),1.2642411176571153,1e-9);
approx(inductorEnergy(0.1,2),0.2,1e-9);
});
