import test from 'node:test';import assert from 'node:assert/strict';
import {backoffDelay,shouldRetry} from '../src/core/retryBackoff.js';
test('doubles, caps, jitter bounded',()=>{
 assert.equal(backoffDelay(0),250);assert.equal(backoffDelay(2),1000);
 assert.equal(backoffDelay(10),8000);assert.equal(backoffDelay(0,{jitter:0.2}),300);
 assert.equal(shouldRetry(3),true);assert.equal(shouldRetry(4),false);});
