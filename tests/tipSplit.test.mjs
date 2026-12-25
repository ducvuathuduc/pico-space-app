import test from 'node:test'; import assert from 'node:assert/strict';
import {splitBill,tipAmount} from '../src/core/tipSplit.js';
test('tipSplit',()=>{const r=splitBill(100,10,4);assert.equal(r.grand,110);assert.equal(r.perPerson,27.5);assert.equal(tipAmount(80,15),12);});
