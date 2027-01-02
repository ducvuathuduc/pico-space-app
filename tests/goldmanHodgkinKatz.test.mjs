import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { ghkVoltageMv } from '../src/core/goldmanHodgkinKatz.js';
test('goldmanHodgkinKatz', () => {
approx(ghkVoltageMv(1,0,0,140,5,12,145,10,110),-89.05869403814573,1e-9);
approx(ghkVoltageMv(1,0.04,0.45,140,5,12,145,10,110),-67.32621759860133,1e-9);
});
