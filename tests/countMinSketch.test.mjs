import test from 'node:test'; import assert from 'node:assert/strict';
import {CountMinSketch} from '../src/core/countMinSketch.js';
test('countMinSketch',()=>{const s=new CountMinSketch(256,4);
for(let i=0;i<50;i++)s.add('exhibit-a');
for(let i=0;i<5;i++)s.add('exhibit-b');
assert.ok(s.estimate('exhibit-a')>=50);assert.ok(s.estimate('exhibit-b')>=5);
assert.ok(s.estimate('exhibit-a')>s.estimate('exhibit-b'));});
