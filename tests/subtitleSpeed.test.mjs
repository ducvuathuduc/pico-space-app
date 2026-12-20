import test from 'node:test'; import assert from 'node:assert/strict';
import{subtitleOk}from'../src/core/subtitleSpeed.js';
test('subtitleSpeed',()=>{assert.equal(subtitleOk(40,2),true);assert.equal(subtitleOk(60,2),false);});
