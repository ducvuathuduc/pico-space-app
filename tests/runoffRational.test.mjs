import test from 'node:test'; import assert from 'node:assert/strict';
import { peakRunoffM3s, runoffVolumeM3, runoffDepthMm, requiredCoeffForPeak } from '../src/core/runoffRational.js';
const approx = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('runoffRational', () => {
  approx(peakRunoffM3s(0.9, 50, 10), 1.25);
  approx(runoffVolumeM3(20, 10), 2000);
  approx(runoffVolumeM3(20, 10, 0.5), 1000);
  approx(runoffDepthMm(0.9, 50), 45);
  approx(requiredCoeffForPeak(1.25, 50, 10), 0.9);
});
