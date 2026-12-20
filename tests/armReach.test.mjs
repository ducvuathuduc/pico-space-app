import test from 'node:test'; import assert from 'node:assert/strict';
import{inReach}from'../src/core/armReach.js';
test('armReach',()=>{assert.equal(inReach(0.5),true);assert.equal(inReach(0.8),false);});
