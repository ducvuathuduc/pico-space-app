import test from 'node:test'; import assert from 'node:assert/strict';
import {createRatings} from '../src/core/ratings.js';
test('ratings validate, replace, average and rank',()=>{
  const r=createRatings(); r.rate('a',5); r.rate('b',3); r.rate('a',4);
  assert.equal(r.average(),3.5); assert.equal(r.distribution()[4],1);
  assert.equal(r.topRated(1)[0].id,'a'); assert.throws(()=>r.rate('x',6));
  assert.throws(()=>r.rate('x',2.5));});
