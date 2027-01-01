import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { braytonEfficiency, pressureRatioFromBraytonEfficiency } from '../src/core/braytonCycleEfficiency.js';
test('braytonCycleEfficiency', () => {
approx(braytonEfficiency(8),0.44794,1e-4);
approx(braytonEfficiency(20),0.57511,1e-4);
approx(pressureRatioFromBraytonEfficiency(0.44794),8,0.05);
});
