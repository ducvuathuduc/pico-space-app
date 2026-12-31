import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { cardiacOutputLMin, ejectionFractionPct, strokeVolumeMl } from '../src/core/cardiacOutput.js';
test('cardiacOutput', () => {
approx(cardiacOutputLMin(70,70),4.9,1e-12);
approx(strokeVolumeMl(120,50),70,1e-12);
approx(ejectionFractionPct(120,50),58.33,0.01);
});
