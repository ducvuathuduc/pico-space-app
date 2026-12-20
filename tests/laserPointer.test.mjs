import test from 'node:test'; import assert from 'node:assert/strict';
import{nearestHit}from'../src/core/laserPointer.js';
test('laserPointer',()=>{assert.equal(nearestHit([{id:'a',dist:3},{id:'b',dist:1}]).id,'b');assert.equal(nearestHit([]),null);});
