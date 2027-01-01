import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { cooledTemperature, coolingHalfTime, coolingConstantFromTemps } from '../src/core/newtonCoolingLaw.js';
test('newtonCoolingLaw', () => {
approx(cooledTemperature(20,100,0.1,10),49.43035529,1e-6);
approx(coolingHalfTime(0.1),6.9315,1e-3);
approx(coolingConstantFromTemps(20,100,49.43035529,10),0.1,1e-6);
});
