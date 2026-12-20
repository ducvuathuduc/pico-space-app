import test from 'node:test'; import assert from 'node:assert/strict';
import{eyeOffset}from'../src/core/heightCalibration.js';
test('heightCalibration',()=>{assert.equal(eyeOffset(1.4),0.2);assert.equal(eyeOffset(1.6),0);});
