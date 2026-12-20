import test from 'node:test'; import assert from 'node:assert/strict';
import{limitTurn}from'../src/core/turnRate.js';
test('turnRate',()=>{assert.equal(limitTurn(90,45,1),45);assert.equal(limitTurn(-90,45,0.5),-22.5);assert.equal(limitTurn(10,45,1),10);});
