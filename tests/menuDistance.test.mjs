import test from 'node:test'; import assert from 'node:assert/strict';
import{menuDistance}from'../src/core/menuDistance.js';
test('menuDistance',()=>{assert.equal(menuDistance(0.2),0.35);assert.equal(menuDistance(1),0.7);});
