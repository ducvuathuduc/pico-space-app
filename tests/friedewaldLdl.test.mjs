import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { friedewaldLdl, nonHdlCholesterol } from '../src/core/friedewaldLdl.js';
test('friedewaldLdl', () => {
approx(friedewaldLdl(200,50,150),120,1e-9);
approx(nonHdlCholesterol(200,50),150,1e-9);
});
