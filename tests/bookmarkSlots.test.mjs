import test from 'node:test';import assert from 'node:assert/strict';
import {createBookmarks} from '../src/core/bookmarkSlots.js';
test('save recall clear and range check',()=>{
 const b=createBookmarks(3);b.save(1,{exhibit:'vase',yaw:90});
 assert.deepEqual(b.recall(1),{exhibit:'vase',yaw:90});assert.equal(b.recall(0),null);
 assert.deepEqual(b.used(),[1]);b.clear(1);assert.deepEqual(b.used(),[]);
 assert.throws(()=>b.save(3,{}),RangeError);});
