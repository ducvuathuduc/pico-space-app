import test from 'node:test'; import assert from 'node:assert/strict';
import{clampIpd}from'../src/core/ipdClamp.js';
test('ipdClamp',()=>{assert.equal(clampIpd(50),58);assert.equal(clampIpd(80),72);assert.equal(clampIpd(64),64);});
