import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { positionalEncodingValue, positionalEncodingVector } from '../src/core/sinusoidalPositionalEncoding.js';
test('sinusoidalPositionalEncoding', () => {
approx(positionalEncodingValue(1,0,4),0.841471,1e-6);
approx(positionalEncodingValue(1,1,4),0.540302,1e-6);
approx(positionalEncodingValue(1,2,4),0.00999983,1e-7);
approx(positionalEncodingVector(1,4)[3],0.99995,1e-6);
approx(positionalEncodingValue(0,0,512),0,1e-12);
});
