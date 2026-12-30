import test from 'node:test'; import assert from 'node:assert/strict';
import { tideHeight, tideRangeApprox } from '../src/core/harmonicTide.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('harmonicTide', () => {
const m2=[{amplitude:1,speedDegPerHour:28.984,phaseDeg:0}];
approx(tideHeight(2,m2,0),3);
approx(tideHeight(2,[],5),2);
approx(tideRangeApprox(0,m2,360/28.984),2,0.01);
});
