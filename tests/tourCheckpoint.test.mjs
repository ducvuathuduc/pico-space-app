import test from 'node:test'; import assert from 'node:assert/strict';
import { makeCheckpoint, parseCheckpoint } from '../src/core/tourCheckpoint.js';
test('tourCheckpoint round-trips, clamps index and rejects foreign tours', () => {
  const cp=makeCheckpoint('main',2,['a','b','b']);
  assert.deepEqual(cp.visited,['a','b']);
  const back=parseCheckpoint(JSON.stringify(cp),'main',5);
  assert.equal(back.index,2); assert.equal(back.complete,false);
  assert.equal(parseCheckpoint(JSON.stringify(cp),'other',5),null);
  assert.equal(parseCheckpoint('not json','main',5),null);
  const over=parseCheckpoint(JSON.stringify(makeCheckpoint('main',99,['a','b'])),'main',2);
  assert.equal(over.index,1); assert.equal(over.complete,true);
});
