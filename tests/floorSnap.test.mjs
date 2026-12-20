import test from 'node:test'; import assert from 'node:assert/strict';
import{snapFloor}from'../src/core/floorSnap.js';
test('floorSnap',()=>{assert.equal(snapFloor(0.02),0);assert.equal(snapFloor(0.5),0.5);});
