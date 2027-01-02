import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { prandtlNumber, dittusBoelterNu } from '../src/core/prandtlNusselt.js';
test('prandtlNusselt', () => {
approx(prandtlNumber(1e-6,1.4e-7),7.142857142857142,1e-9);
approx(dittusBoelterNu(10000,7),79.39022851754193,1e-9);
});
