import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { fermiEnergy, fermiTemperature } from '../src/core/fermiEnergy.js';
test('fermiEnergy', () => {
approx(fermiEnergy(8.47e28),1.1267725818968546e-18,1e-9);
approx(fermiTemperature(8.47e28),81611.80588961094,1e-9);
});
