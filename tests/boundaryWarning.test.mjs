import test from 'node:test'; import assert from 'node:assert/strict';
import{boundaryWarn}from'../src/core/boundaryWarning.js';
test('boundaryWarning',()=>{assert.equal(boundaryWarn(0.1),'danger');assert.equal(boundaryWarn(2),'safe');});
