import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { pressureAtPoint2, dynamicPressurePa, totalPressurePa } from '../src/core/bernoulliEquation.js';
test('bernoulliEquation', () => {
approx(dynamicPressurePa(1000,10),50000,1e-9);
approx(pressureAtPoint2(101325,1000,0,10),51325,1e-9);
approx(totalPressurePa(101325,1.225,50),102856.25,0.01);
});
