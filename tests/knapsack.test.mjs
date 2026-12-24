import test from 'node:test'; import assert from 'node:assert/strict';
import {knapsack} from '../src/core/knapsack.js';
test('knapsack',()=>{const r=knapsack([{id:'a',weight:2,value:3},{id:'b',weight:3,value:4},{id:'c',weight:4,value:5}],5);
assert.equal(r.value,7);assert.deepEqual(r.items.map(i=>i.id),['a','b']);
assert.equal(knapsack([],10).value,0);
assert.equal(knapsack([{weight:10,value:5}],3).value,0);});
