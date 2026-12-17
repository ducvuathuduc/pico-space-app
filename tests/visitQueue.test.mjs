import test from 'node:test'; import assert from 'node:assert/strict';
import {createVisitQueue} from '../src/core/visitQueue.js';
test('queue dedupes, walks, skips and completes',()=>{
  const q=createVisitQueue(['a','a','b']); assert.equal(q.size,2);
  q.enqueue('c'); q.enqueue('a'); assert.deepEqual(q.list(),['a','b','c']);
  assert.equal(q.skip(),'b'); assert.equal(q.next(),'b');
  assert.deepEqual(q.completed(),['b']); q.remove('a');
  assert.equal(q.next(),'c'); assert.ok(q.isComplete); assert.equal(q.next(),null);});
