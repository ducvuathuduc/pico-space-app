import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { hydraulicGradient, specificDischarge, volumetricFlow } from '../src/core/darcyGroundwaterFlow.js';
test('darcyGroundwaterFlow', () => {
approx(hydraulicGradient(1,100),0.01,1e-12);
approx(specificDischarge(10,0.01),0.1,1e-12);
approx(volumetricFlow(10,100,0.01),10,1e-12);
});
