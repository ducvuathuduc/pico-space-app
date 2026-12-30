import test from 'node:test'; import assert from 'node:assert/strict';
import { windComponents, windFromComponents } from '../src/core/windVectorComponents.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('windVectorComponents', () => {
// Northerly wind (from 0 deg) blows southward: v negative.
const n=windComponents(10,0); approx(n.u,0); approx(n.v,-10);
// Westerly (from 270) blows eastward: u positive.
const w=windComponents(10,270); approx(w.u,10,1e-9); approx(w.v,0,1e-9);
const back=windFromComponents(w.u,w.v);
approx(back.speedMs,10); approx(back.directionFromDeg,270,1e-9);
});
