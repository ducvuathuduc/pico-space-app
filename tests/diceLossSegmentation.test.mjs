import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { diceCoefficient, diceLoss } from '../src/core/diceLossSegmentation.js';
test('diceLossSegmentation', () => {
approx(diceCoefficient(80,100,100),0.8,1e-9);
approx(diceLoss(80,100,100),0.2,1e-9);
});
