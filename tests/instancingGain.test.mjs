import test from 'node:test'; import assert from 'node:assert/strict';
import{instancingSavings}from'../src/core/instancingGain.js';
test('instancingGain',()=>{assert.equal(instancingSavings(50),49);assert.equal(instancingSavings(0),0);});
