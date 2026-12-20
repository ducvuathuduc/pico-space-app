import test from 'node:test'; import assert from 'node:assert/strict';
import{slotsLeft}from'../src/core/ticketSlots.js';
test('ticketSlots',()=>{assert.equal(slotsLeft(20,25),0);assert.equal(slotsLeft(20,5),15);});
