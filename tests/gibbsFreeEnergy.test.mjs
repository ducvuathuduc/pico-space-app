import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { deltaGKj, equilibriumConstant, isSpontaneous } from '../src/core/gibbsFreeEnergy.js';
test('gibbsFreeEnergy', () => {
approx(deltaGKj(-100,298,0.1),-129.8,1e-9);
approx(equilibriumConstant(0,298),1,1e-12);
assert.ok(equilibriumConstant(-10,298)>1);
assert.equal(isSpontaneous(-1),true);
assert.equal(isSpontaneous(1),false);
});
