import test from 'node:test'; import assert from 'node:assert/strict';
import { resistanceOhms, awgDiameterMm, awgAreaMm2, loopVoltageDropV } from '../src/core/wireResistance.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('wireResistance', () => {
  approx(resistanceOhms(100, 2.5e-6), 0.672, 0.001);
  approx(awgDiameterMm(12), 2.053);
  approx(awgAreaMm2(12), 3.31);
  approx(awgDiameterMm(10), 2.588);
  approx(loopVoltageDropV(10, 0.672), 13.44);
  assert.ok(awgAreaMm2(10) > awgAreaMm2(12));
});
