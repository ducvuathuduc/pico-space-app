import test from 'node:test'; import assert from 'node:assert/strict';
import{aspectPreset}from'../src/core/photoMode.js';
test('photoMode',()=>{assert.equal(aspectPreset('1:1'),1);assert.ok(Math.abs(aspectPreset('bad')-16/9)<1e-9);});
