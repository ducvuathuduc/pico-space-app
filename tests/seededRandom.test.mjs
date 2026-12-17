import test from 'node:test'; import assert from 'node:assert/strict';
import {seededShuffle,spotlightOfDay,mulberry32} from '../src/core/seededRandom.js';
test('shuffle is deterministic per seed and preserves members',()=>{
  const a=seededShuffle([1,2,3,4,5],42),b=seededShuffle([1,2,3,4,5],42);
  assert.deepEqual(a,b); assert.deepEqual([...a].sort(),[1,2,3,4,5]);
  const r=mulberry32(7); assert.ok(r()>=0&&r()<1);
  assert.equal(spotlightOfDay(['x','y'],new Date(2026,11,17)),
    spotlightOfDay(['x','y'],new Date(2026,11,17)));
  assert.equal(spotlightOfDay([]),null);});
