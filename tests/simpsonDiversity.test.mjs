import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { simpsonIndex, inverseSimpson } from '../src/core/simpsonDiversity.js';
test('simpsonDiversity', () => {
approx(simpsonIndex([50,50]),0.5,1e-12);
approx(inverseSimpson([50,50]),2,1e-12);
approx(simpsonIndex([100]),0,1e-12);
approx(inverseSimpson([25,25,25,25]),4,1e-12);
});
