import test from 'node:test'; import assert from 'node:assert/strict';
import {ltv,ltvToCac,paybackMonths} from '../src/core/customerLtv.js';
test('customerLtv',()=>{assert.equal(ltv(100,80,5),1600);assert.equal(ltvToCac(1600,400),4);assert.equal(paybackMonths(400,100,80),5);});
