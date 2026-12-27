import test from 'node:test'; import assert from 'node:assert/strict';
import { hydraulicPowerW, shaftPowerW, headFromPressureM, flowFromPowerM3s } from '../src/core/pumpPower.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('pumpPower', () => {
  approx(hydraulicPowerW(1000, 0.05, 20), 9810);
  approx(shaftPowerW(9810, 0.75), 13080);
  approx(headFromPressureM(98100), 10);
  approx(flowFromPowerM3s(9810, 1000, 20), 0.05);
  assert.throws(() => shaftPowerW(100, 0), RangeError);
});
