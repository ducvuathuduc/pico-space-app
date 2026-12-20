import test from 'node:test'; import assert from 'node:assert/strict';
import{patternMs}from'../src/core/hapticPattern.js';
test('hapticPattern',()=>{assert.equal(patternMs([{duration:50,pause:20},{duration:30}]),100);});
