import test from 'node:test'; import assert from 'node:assert/strict';
import { recommendedShadowBias, shadowTexelSize } from '../src/core/shadowBias.js';
test('shadowBias scales with texel size/slope and stays clamped', () => {
  assert.ok(Math.abs(shadowTexelSize(10,2048)-20/2048)<1e-12);
  const flat=recommendedShadowBias(0.001,0);
  const sloped=recommendedShadowBias(0.001,2);
  assert.ok(sloped>flat);
  assert.equal(recommendedShadowBias(1,10),0.01);
  assert.equal(recommendedShadowBias(1e-9,0),0.0001);
  assert.throws(()=>recommendedShadowBias(0),RangeError);
});
