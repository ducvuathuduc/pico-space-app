import test from 'node:test'; import assert from 'node:assert/strict';
import { towerRangeC, towerApproachC, towerEffectiveness, towerHeatKw } from '../src/core/coolingTowerPerformance.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('coolingTowerPerformance', () => {
approx(towerRangeC(37,32),5);
approx(towerApproachC(32,27),5);
approx(towerEffectiveness(37,32,27),0.5);
approx(towerHeatKw(10,5),209.3,0.01);
});
