import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { BOHR_RADIUS, bohrRadius, bohrEnergyEv, bohrSpeed } from '../src/core/bohrHydrogenAtom.js';
test('bohrHydrogenAtom', () => {
approx(bohrRadius(2),2.116708843612e-10,1e-9);
approx(bohrEnergyEv(2),-3.4014232807485,1e-9);
approx(bohrSpeed(2),1093845.63182,1e-9);
});
