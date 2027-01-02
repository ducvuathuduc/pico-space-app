import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { matthewsCorrelation } from '../src/core/matthewsCorrelation.js';
test('matthewsCorrelation', () => {
approx(matthewsCorrelation(50,50,0,0),1,1e-9);
approx(matthewsCorrelation(40,40,10,10),0.6,1e-9);
});
