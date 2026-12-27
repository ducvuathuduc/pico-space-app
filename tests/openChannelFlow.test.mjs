import test from 'node:test'; import assert from 'node:assert/strict';
import { hydraulicRadiusM, manningDischargeM3s, froudeNumber, flowRegime } from '../src/core/openChannelFlow.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('openChannelFlow', () => {
  approx(hydraulicRadiusM(26, 16), 1.625);
  approx(manningDischargeM3s(0.03, 10, 1.5, 0.001), 13.81);
  approx(froudeNumber(2, 1), 0.638);
  assert.equal(flowRegime(0.5), 'subcritical');
  assert.equal(flowRegime(1), 'critical');
  assert.equal(flowRegime(1.5), 'supercritical');
});
