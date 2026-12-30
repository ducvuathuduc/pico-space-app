import test from 'node:test'; import assert from 'node:assert/strict';
import { threePhaseActiveW, threePhaseApparentVa, threePhaseReactiveVar, threePhaseCurrentA } from '../src/core/threePhasePower.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('threePhasePower', () => {
// 400 V, 10 A, pf 0.9 -> about 6235 W.
approx(threePhaseActiveW(400,10,0.9),6235.4,1);
approx(threePhaseApparentVa(400,10),6928.2,1);
approx(threePhaseCurrentA(threePhaseActiveW(400,10,0.9),400,0.9),10,1e-9);
assert.ok(threePhaseReactiveVar(400,10,0.9)>0);
approx(threePhaseReactiveVar(400,10,1),0,1e-9);
});
