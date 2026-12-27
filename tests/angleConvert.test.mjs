import test from 'node:test'; import assert from 'node:assert/strict';
import { degToRad, radToDeg, degToGradian, gradianToDeg, dmsToDecimal, decimalToDms } from '../src/core/angleConvert.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('angleConvert', () => {
  approx(degToRad(180), Math.PI);
  approx(radToDeg(Math.PI / 2), 90);
  approx(degToGradian(180), 200);
  approx(gradianToDeg(100), 90);
  approx(dmsToDecimal(45, 30, 0), 45.5);
  approx(dmsToDecimal(-45, 30, 0), -45.5);
  const dms = decimalToDms(45.5);
  assert.equal(dms.degrees, 45); assert.equal(dms.minutes, 30); approx(dms.seconds, 0);
});
