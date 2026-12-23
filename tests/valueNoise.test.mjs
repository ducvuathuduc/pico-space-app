import test from 'node:test'; import assert from 'node:assert/strict';
import {valueNoise2d,fbm2d} from '../src/core/valueNoise.js';
test('valueNoise',()=>{const v=valueNoise2d(1.5,2.5,7);assert.ok(v>=0&&v<=1);
assert.equal(valueNoise2d(1.5,2.5,7),v);
const f=fbm2d(0.3,0.7,4,1);assert.ok(f>=0&&f<=1);});
