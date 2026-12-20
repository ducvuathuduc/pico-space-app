import test from 'node:test'; import assert from 'node:assert/strict';
import{densityLevel}from'../src/core/crowdDensity.js';
test('crowdDensity',()=>{assert.equal(densityLevel(2,20),'quiet');assert.equal(densityLevel(30,20),'crowded');});
