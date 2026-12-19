import test from 'node:test'; import assert from 'node:assert/strict';
import { nextProbeToRefresh } from '../src/core/probeRefresh.js';
test('nearest stale probe, null when fresh', () => {
  const probes = [{id:'a',distance:5,updatedAt:0},{id:'b',distance:2,updatedAt:0}];
  assert.equal(nextProbeToRefresh(probes, 6000), 'b');
  assert.equal(nextProbeToRefresh(probes, 1000), null);
});
