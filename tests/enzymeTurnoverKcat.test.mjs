import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { kcatFromVmax, catalyticEfficiency } from '../src/core/enzymeTurnoverKcat.js';
test('enzymeTurnoverKcat', () => {
approx(kcatFromVmax(100,2),50,1e-9);
approx(catalyticEfficiency(50,0.001),50000,1e-9);
});
