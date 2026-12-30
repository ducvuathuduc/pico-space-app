import test from 'node:test'; import assert from 'node:assert/strict';
import { greatCircleMidpoint } from '../src/core/greatCircleMidpoint.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('greatCircleMidpoint', () => {
const m=greatCircleMidpoint(0,0,0,90);
approx(m.lat,0); approx(m.lon,45);
const same=greatCircleMidpoint(10,106,10,106);
approx(same.lat,10,1e-9); approx(same.lon,106,1e-9);
// Antimeridian crossing: midpoint of 179E and 179W sits at 180.
const cross=greatCircleMidpoint(0,179,0,-179);
approx(Math.abs(cross.lon),180,1e-6);
});
