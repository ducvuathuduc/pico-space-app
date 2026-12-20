import test from 'node:test'; import assert from 'node:assert/strict';
import{eyeScale}from'../src/core/eyeBufferScale.js';
test('eyeBufferScale',()=>{assert.equal(eyeScale(0.5),1.2);assert.equal(eyeScale(0.05),0.85);assert.equal(eyeScale(-1),0.7);});
