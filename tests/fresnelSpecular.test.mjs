import test from 'node:test'; import assert from 'node:assert/strict';
import { fresnelSchlick, blinnPhongSpecular } from '../src/core/fresnelSpecular.js';
test('fresnelSpecular peaks at grazing angles and aligned half-vector', () => {
  assert.equal(fresnelSchlick(1, 0.04), 0.04);
  assert.equal(fresnelSchlick(0, 0.04), 1);
  assert.ok(fresnelSchlick(0.5, 0.04) > 0.04);
  assert.equal(blinnPhongSpecular([0, 0, 1], [0, 0, 1], [0, 0, 1], 32), 1);
  assert.equal(blinnPhongSpecular([0, 0, 1], [0, 0, -1], [0, 0, 1], 32), 0);
});
