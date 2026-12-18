import test from 'node:test';import assert from 'node:assert/strict';
import {createPreloadQueue} from '../src/core/preloadQueue.js';
test('concurrency bound, completion frees slots',()=>{
 const q=createPreloadQueue(['a','b','c','d'],{concurrency:2});
 assert.deepEqual(q.nextBatch(),['a','b']);assert.deepEqual(q.nextBatch(),[]);
 q.complete('a');assert.deepEqual(q.nextBatch(),['c']);
 q.complete('b');q.complete('c');assert.deepEqual(q.nextBatch(),['d']);
 q.complete('d');assert.equal(q.finished,true);assert.equal(q.doneCount,4);});
