import test from 'node:test'; import assert from 'node:assert/strict';
import{deadzone}from'../src/core/deadzone.js';
test('deadzone',()=>{assert.equal(deadzone(0.1),0);assert.equal(deadzone(1),1);assert.ok(Math.abs(deadzone(-0.575)+0.5)<1e-9);});
