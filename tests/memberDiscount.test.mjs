import test from 'node:test'; import assert from 'node:assert/strict';
import{memberPrice}from'../src/core/memberDiscount.js';
test('memberDiscount',()=>{assert.equal(memberPrice(100,15),85);assert.equal(memberPrice(49.99,10),44.99);});
