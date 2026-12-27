import test from 'node:test'; import assert from 'node:assert/strict';
import { parsecsFromParallax, lightYearsFromParsecs, parsecsFromLightYears, parallaxFromParsecs } from '../src/core/parallaxDistance.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('parallaxDistance', () => {
  approx(parsecsFromParallax(0.1), 10, 1e-9);
  approx(lightYearsFromParsecs(10), 32.62, 0.01);
  approx(parsecsFromLightYears(32.6156), 10, 0.01);
  approx(parallaxFromParsecs(4), 0.25, 1e-9);
  assert.throws(() => parsecsFromParallax(0), RangeError);
});
