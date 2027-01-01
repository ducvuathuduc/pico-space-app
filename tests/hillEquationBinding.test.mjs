import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { hillFractionalSaturation, ligandForFraction } from '../src/core/hillEquationBinding.js';
test('hillEquationBinding', () => {
approx(hillFractionalSaturation(10,10,2),0.5,1e-12);
approx(hillFractionalSaturation(30,10,2),0.9,1e-12);
approx(ligandForFraction(10,2,0.9),30,1e-9);
});
