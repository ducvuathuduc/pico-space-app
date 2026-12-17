import test from 'node:test'; import assert from 'node:assert/strict';
import {blendHex,blendPresets} from '../src/core/lightingPresets.js';
test('colour blending endpoints and midpoint; preset intensities lerp',()=>{
  assert.equal(blendHex('#000000','#ffffff',0),'#000000');
  assert.equal(blendHex('#000000','#ffffff',1),'#ffffff');
  assert.equal(blendHex('#000000','#ffffff',.5),'#808080');
  const mid=blendPresets('day','night',.5);
  assert.ok(mid.ambientIntensity<.85&&mid.accentIntensity>1);
  assert.throws(()=>blendPresets('day','dusk',.5));});
