import test from 'node:test'; import assert from 'node:assert/strict';
import {paginate,pageCount} from '../src/core/pagination.js';
test('paginate slices and clamps page',()=>{
  const r=paginate([1,2,3,4,5],2,2); assert.deepEqual(r.items,[3,4]);
  assert.equal(r.pages,3); assert.ok(r.hasPrev&&r.hasNext);
  assert.equal(paginate([1],99,2).page,1); assert.equal(pageCount(0,5),1);
  assert.throws(()=>paginate([],1,0));});
