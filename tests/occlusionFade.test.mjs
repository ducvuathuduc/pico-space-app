import test from 'node:test';import assert from 'node:assert/strict';
import {fadeOpacity} from '../src/core/occlusionFade.js';
test('full near, zero far, linear between',()=>{
 assert.equal(fadeOpacity(2),1);assert.equal(fadeOpacity(18),0);assert.equal(fadeOpacity(30),0);
 assert.equal(fadeOpacity(13),0.5);assert.equal(fadeOpacity(NaN),1);});
