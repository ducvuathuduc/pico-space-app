import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { lincolnPetersenEstimate, chapmanEstimate, chapmanStandardError } from '../src/core/markRecaptureEstimate.js';
test('markRecaptureEstimate', () => {
approx(lincolnPetersenEstimate(100,80,20),400,1e-9);
approx(chapmanEstimate(100,80,20),388.571,0.01);
approx(chapmanStandardError(100,80,20),63.62,0.05);
});
