import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { visVivaSpeed, circularOrbitSpeed, orbitalEnergyPerMass } from '../src/core/visVivaSpeed.js';
test('visVivaSpeed', () => {
approx(visVivaSpeed(398600,7000,7000),7.546049108166282,1e-9);
approx(circularOrbitSpeed(398600,7000),7.546049108166282,1e-9);
approx(orbitalEnergyPerMass(398600,7000),-28.47142857142857,1e-9);
});
