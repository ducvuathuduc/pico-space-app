import test from 'node:test'; import assert from 'node:assert/strict';
import{loyaltyEarn}from'../src/core/loyaltyPoints.js';
test('loyaltyPoints',()=>{assert.equal(loyaltyEarn(99.9),99);assert.equal(loyaltyEarn(50,2),100);});
