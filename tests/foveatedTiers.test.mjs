import test from 'node:test'; import assert from 'node:assert/strict';
import { fovealScale, pixelSavings } from '../src/core/foveatedTiers.js';
test('tiers step down with eccentricity', () => {
  assert.equal(fovealScale(5), 1); assert.equal(fovealScale(20), 0.7);
  assert.equal(fovealScale(60), 0.3); assert.equal(pixelSavings(20), 0.51);
});
