import test from 'node:test'; import assert from 'node:assert/strict';
import { correctionVar, capacitorFarads } from '../src/core/powerFactorCorrection.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('powerFactorCorrection', () => {
// 10 kW, 0.8 -> 0.95: tan diff 0.75-0.3287=0.4213 -> 4213 var.
approx(correctionVar(10000,0.8,0.95),4213,5);
approx(correctionVar(10000,0.95,0.95),0,1e-9);
assert.ok(capacitorFarads(4213,230,50)>0);
approx(capacitorFarads(2*Math.PI*50*230*230,230,50),1,1e-9);
});
