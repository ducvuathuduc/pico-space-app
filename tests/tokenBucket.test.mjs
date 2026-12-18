import test from 'node:test';import assert from 'node:assert/strict';
import {createTokenBucket} from '../src/core/tokenBucket.js';
test('burst drains, refill restores',()=>{
 const b=createTokenBucket({capacity:3,refillPerSec:2});
 assert.equal(b.allow(0),true);assert.equal(b.allow(0),true);assert.equal(b.allow(0),true);
 assert.equal(b.allow(0),false);assert.equal(b.allow(500),true);assert.equal(b.allow(500),false);
 assert.equal(b.allow(10500),true);});
