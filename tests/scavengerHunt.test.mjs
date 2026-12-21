import test from 'node:test'; import assert from 'node:assert/strict';
import { createScavengerHunt } from '../src/core/scavengerHunt.js';
test('scavengerHunt tracks finds, completion and restore', () => {
  const hunt = createScavengerHunt(['a','b','b','c']);
  assert.equal(hunt.collect('b').accepted, true);
  assert.equal(hunt.collect('b').reason, 'already-found');
  assert.equal(hunt.collect('zzz').reason, 'unknown');
  assert.deepEqual(hunt.remaining(), ['a','c']);
  assert.ok(Math.abs(hunt.progress() - 1/3) < 1e-9);
  const saved = hunt.serialize();
  const resumed = createScavengerHunt(['a','b','c']);
  resumed.restore([...saved, 'bogus']);
  assert.deepEqual(resumed.remaining(), ['a','c']);
  resumed.collect('a');
  assert.equal(resumed.collect('c').complete, true);
  assert.throws(() => createScavengerHunt([]), RangeError);
});
