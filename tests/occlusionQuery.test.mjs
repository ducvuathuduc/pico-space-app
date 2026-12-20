import test from 'node:test'; import assert from 'node:assert/strict';
import{isVisible}from'../src/core/occlusionQuery.js';
test('occlusionQuery',()=>{assert.equal(isVisible(50,1000),true);assert.equal(isVisible(5,1000),false);assert.equal(isVisible(5,0),false);});
