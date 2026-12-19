import test from 'node:test'; import assert from 'node:assert/strict';
import { shadowTier } from '../src/core/shadowQuality.js';
test('tiers by fps, off when struggling', () => {
  assert.equal(shadowTier(90).mapSize, 2048);
  assert.equal(shadowTier(50).mapSize, 512);
  assert.equal(shadowTier(30).mapSize, 0);
});
