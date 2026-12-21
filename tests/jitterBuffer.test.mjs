import test from 'node:test'; import assert from 'node:assert/strict';
import { recommendedBufferMs, bufferHealth } from '../src/core/jitterBuffer.js';
test('jitterBuffer scales with jitter, caps latency, reports health', () => {
  assert.equal(recommendedBufferMs(0),40);
  assert.equal(recommendedBufferMs(20),100);
  assert.equal(recommendedBufferMs(500),300);
  assert.equal(bufferHealth(10,100),'starving');
  assert.equal(bufferHealth(100,100),'healthy');
  assert.equal(bufferHealth(250,100),'bloated');
});
