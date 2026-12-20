import test from 'node:test'; import assert from 'node:assert/strict';
import{decimatedTris}from'../src/core/meshDecimation.js';
test('meshDecimation',()=>{assert.equal(decimatedTris(1000,0.5),500);assert.equal(decimatedTris(10,0.01),12);});
