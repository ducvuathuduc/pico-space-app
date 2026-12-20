import test from 'node:test'; import assert from 'node:assert/strict';
import{giftWrapFee}from'../src/core/giftWrap.js';
test('giftWrap',()=>{assert.equal(giftWrapFee(0),0);assert.equal(giftWrapFee(3),6);});
