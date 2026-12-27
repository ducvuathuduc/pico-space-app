import test from 'node:test'; import assert from 'node:assert/strict';
import { pitchPercent, pitchDegrees, pitchPer12, rafterLength, riseFromPitchDegrees } from '../src/core/roofPitch.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('roofPitch', () => {
  approx(pitchPercent(3, 12), 25);
  approx(pitchDegrees(3, 12), 14.04);
  approx(pitchPer12(3, 12), 3);
  approx(rafterLength(3, 4), 5);
  approx(riseFromPitchDegrees(45, 10), 10);
  approx(pitchDegrees(12, 12), 45);
});
