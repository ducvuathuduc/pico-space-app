import test from 'node:test'; import assert from 'node:assert/strict';
import{needsReprojection}from'../src/core/reprojection.js';
test('reprojection',()=>{assert.equal(needsReprojection(20),true);assert.equal(needsReprojection(10),false);});
