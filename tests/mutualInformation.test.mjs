import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { mutualInformation, conditionalEntropy } from '../src/core/mutualInformation.js';
test('mutualInformation', () => {
approx(mutualInformation(2,2,3),1,1e-9);
approx(conditionalEntropy(3,2),1,1e-9);
});
