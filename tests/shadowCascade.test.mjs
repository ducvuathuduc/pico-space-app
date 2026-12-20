import test from 'node:test'; import assert from 'node:assert/strict';
import{cascadeSplits}from'../src/core/shadowCascade.js';
test('shadowCascade',()=>{const s=cascadeSplits(1,100,2);assert.equal(s.length,2);assert.ok(Math.abs(s[0]-10)<1e-9);assert.ok(Math.abs(s[1]-100)<1e-9);});
