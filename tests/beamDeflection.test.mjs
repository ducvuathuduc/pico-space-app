import test from 'node:test'; import assert from 'node:assert/strict';
import { cantileverTipDeflectionM, simplySupportedCentreDeflectionM, cantileverMaxMomentNm, simplySupportedMaxMomentNm } from '../src/core/beamDeflection.js';
const approx = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('beamDeflection', () => {
  approx(cantileverTipDeflectionM(1000, 2, 200e9, 8e-6), 0.001667, 1e-6);
  approx(simplySupportedCentreDeflectionM(1000, 2, 200e9, 8e-6), 0.000104, 1e-6);
  approx(cantileverMaxMomentNm(1000, 2), 2000, 1e-9);
  approx(simplySupportedMaxMomentNm(1000, 2), 500, 1e-9);
  assert.ok(cantileverTipDeflectionM(1000, 4, 200e9, 8e-6) > cantileverTipDeflectionM(1000, 2, 200e9, 8e-6) * 7.9);
});
