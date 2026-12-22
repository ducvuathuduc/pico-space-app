import test from 'node:test'; import assert from 'node:assert/strict';
import { createPriorityQueue } from '../src/core/priorityQueue.js';
test('priorityQueue pops lowest priority, FIFO on ties', () => {
  const pq = createPriorityQueue();
  pq.push('far', 10); pq.push('near', 1); pq.push('mid-a', 5); pq.push('mid-b', 5);
  assert.equal(pq.peek(), 'near'); assert.equal(pq.size, 4);
  assert.deepEqual([pq.pop(), pq.pop(), pq.pop(), pq.pop()], ['near', 'mid-a', 'mid-b', 'far']);
  assert.equal(pq.pop(), undefined);
});
