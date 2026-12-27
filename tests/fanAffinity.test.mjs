import test from 'node:test'; import assert from 'node:assert/strict';
import { flowAtSpeed, pressureAtSpeed, powerAtSpeed, speedRatioForFlow, powerSavingFraction } from '../src/core/fanAffinity.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('fanAffinity', () => {
  approx(flowAtSpeed(1000, 0.8), 800);
  approx(pressureAtSpeed(500, 0.8), 320);
  approx(powerAtSpeed(2000, 0.8), 1024);
  approx(speedRatioForFlow(800, 1000), 0.8);
  approx(powerSavingFraction(0.8), 0.488);
});
