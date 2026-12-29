import test from 'node:test'; import assert from 'node:assert/strict';
import { radarMaxRangeM, rangeFromEchoSeconds, echoSecondsForRange, radarDopplerHz } from '../src/core/radarRange.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('radarRange', () => {
const base = { txPowerW: 1000, antennaGain: 1000, wavelengthM: 0.03,
  crossSectionM2: 1, minDetectableW: 1e-12 };
const r1 = radarMaxRangeM(base);
assert.ok(r1 > 4000 && r1 < 6000);
// 16x transmit power doubles the range (fourth-root law).
approx(radarMaxRangeM({ ...base, txPowerW: 16000 }) / r1, 2, 1e-9);
approx(rangeFromEchoSeconds(echoSecondsForRange(150000)), 150000, 1e-6);
approx(radarDopplerHz(15, 0.03), 1000);
});
