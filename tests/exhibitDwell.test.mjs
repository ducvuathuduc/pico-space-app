import test from 'node:test'; import assert from 'node:assert/strict';
import{engagement}from'../src/core/exhibitDwell.js';
test('exhibitDwell',()=>{assert.equal(engagement(50,10),100);assert.equal(engagement(10,0),8);});
