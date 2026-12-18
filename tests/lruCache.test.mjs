import test from 'node:test';import assert from 'node:assert/strict';
import {createLru} from '../src/core/lruCache.js';
test('evicts least recently used, get refreshes recency',()=>{
 const c=createLru(2);c.set('a',1);c.set('b',2);assert.equal(c.get('a'),1);
 c.set('c',3);assert.equal(c.has('b'),false);assert.deepEqual(c.keys(),['a','c']);
 assert.equal(c.get('missing'),undefined);assert.equal(c.size,2);});
