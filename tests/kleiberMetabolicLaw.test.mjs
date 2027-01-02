import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { kleiberBmrKcal, massSpecificBmr } from '../src/core/kleiberMetabolicLaw.js';
test('kleiberMetabolicLaw', () => {
approx(kleiberBmrKcal(70),1694.031844745511,1e-9);
approx(massSpecificBmr(1),70,1e-9);
});
