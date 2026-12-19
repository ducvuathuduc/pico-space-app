import test from 'node:test'; import assert from 'node:assert/strict';
import { attenuation, stereoPan } from '../src/core/spatialAudio.js';
test('attenuation and pan', () => {
  assert.equal(attenuation(0.5), 1); assert.equal(attenuation(4), 0.25);
  assert.equal(attenuation(30), 0); assert.equal(stereoPan(Math.PI / 2), 1);
  assert.equal(stereoPan(0), 0);
});
