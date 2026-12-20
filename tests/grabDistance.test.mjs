import test from 'node:test'; import assert from 'node:assert/strict';
import{canGrab}from'../src/core/grabDistance.js';
test('grabDistance',()=>{assert.equal(canGrab(0.2,10),true);assert.equal(canGrab(0.3,10),false);assert.equal(canGrab(0.2,40),false);});
