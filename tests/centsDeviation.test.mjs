import test from 'node:test'; import assert from 'node:assert/strict';
import { centsBetween, freqFromCents, nearestSemitoneOffset, isInTune } from '../src/core/centsDeviation.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('centsDeviation', () => {
  approx(centsBetween(880, 440), 1200, 1e-9);
  approx(centsBetween(440 * 2 ** (1 / 12), 440), 100, 0.01);
  approx(freqFromCents(440, 1200), 880, 1e-9);
  assert.equal(nearestSemitoneOffset(466.16, 440), 1);
  assert.equal(isInTune(441, 440), true);
  assert.equal(isInTune(450, 440), false);
});
