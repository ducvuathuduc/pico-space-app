import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { meanStress, alternatingStress, goodmanAllowableAlternating, goodmanSafetyFactor } from '../src/core/fatigueGoodmanDiagram.js';
test('fatigueGoodmanDiagram', () => {
approx(meanStress(300,100),200,1e-9);
approx(alternatingStress(300,100),100,1e-9);
approx(goodmanAllowableAlternating(200,150,600),150,1e-9);
approx(goodmanSafetyFactor(100,200,150,600),1.33333,1e-4);
});
