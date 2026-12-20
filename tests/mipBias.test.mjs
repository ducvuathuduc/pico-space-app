import test from 'node:test'; import assert from 'node:assert/strict';
import{mipBias}from'../src/core/mipBias.js';
test('mipBias',()=>{assert.equal(mipBias(1),0);assert.equal(mipBias(8),2);});
