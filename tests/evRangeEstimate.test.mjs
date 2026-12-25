import test from 'node:test'; import assert from 'node:assert/strict';
import {rangeKm,chargeHours,costPer100Km} from '../src/core/evRangeEstimate.js';
test('evRangeEstimate',()=>{assert.equal(rangeKm(60,150),400);assert.equal(chargeHours(45,50,0.9),1);assert.equal(costPer100Km(150,3000),45000);});
