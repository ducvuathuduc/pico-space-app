import test from 'node:test'; import assert from 'node:assert/strict';
import {createThrottle,createDebounce} from '../src/core/throttle.js';
test('throttle limits rate and flushes trailing call',()=>{
  let t=0;const seen=[];const th=createThrottle(v=>seen.push(v),100,()=>t);
  assert.ok(th.call(1)); t=50; assert.equal(th.call(2),false);
  assert.ok(th.hasPending); assert.ok(th.flush()); assert.deepEqual(seen,[1,2]);});
test('debounce fires only after quiet period',()=>{
  let t=0;const seen=[];const d=createDebounce(v=>seen.push(v),100,()=>t);
  d.call('a'); t=50; d.call('b'); t=120; assert.equal(d.poll(),false);
  t=160; assert.ok(d.poll()); assert.deepEqual(seen,['b']);});
