import test from 'node:test'; import assert from 'node:assert/strict';
import{canReturn}from'../src/core/returnWindow.js';
test('returnWindow',()=>{assert.equal(canReturn(30),true);assert.equal(canReturn(31),false);});
