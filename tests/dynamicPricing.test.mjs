import test from 'node:test'; import assert from 'node:assert/strict';
import {demandAt,revenueAt,surgePrice} from '../src/core/dynamicPricing.js';
test('dynamicPricing',()=>{assert.equal(demandAt(100,10,20,-1),50);
assert.equal(revenueAt(100,10,20,-1),1000);
assert.equal(surgePrice(100,0),100);assert.equal(surgePrice(100,1),150);});
