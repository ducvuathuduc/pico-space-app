import test from 'node:test';import assert from 'node:assert/strict';
import {raySphere,nearestHit} from '../src/core/gazeRay.js';
test('hit distance, miss, nearest of several',()=>{
 const o={x:0,y:0,z:0},d={x:0,y:0,z:-1};
 assert.equal(raySphere(o,d,{x:0,y:0,z:-5},1),4);
 assert.equal(raySphere(o,d,{x:3,y:0,z:-5},1),null);
 assert.equal(raySphere(o,d,{x:0,y:0,z:5},1),null);
 const hit=nearestHit(o,d,[{id:'far',center:{x:0,y:0,z:-9},radius:1},
                            {id:'near',center:{x:0,y:0,z:-4},radius:1}]);
 assert.deepEqual(hit,{id:'near',distance:3});});
