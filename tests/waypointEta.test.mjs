import test from 'node:test'; import assert from 'node:assert/strict';
import{etaSeconds}from'../src/core/waypointEta.js';
test('waypointEta',()=>{assert.equal(etaSeconds(10,2),5);assert.equal(etaSeconds(10,0),Infinity);});
