import test from 'node:test'; import assert from 'node:assert/strict';
import { wbgtOutdoorC, wbgtIndoorC, wbgtRiskBand } from '../src/core/wbgtHeatStress.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('wbgtHeatStress', () => {
approx(wbgtOutdoorC(25,40,35),29);
approx(wbgtIndoorC(25,35),28);
assert.equal(wbgtRiskBand(25),'low');
assert.equal(wbgtRiskBand(29),'high');
assert.equal(wbgtRiskBand(33),'extreme');
});
