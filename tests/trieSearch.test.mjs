import test from 'node:test'; import assert from 'node:assert/strict';
import {Trie} from '../src/core/trieSearch.js';
test('trieSearch',()=>{const t=new Trie();['gallery','garden','museum','gala'].forEach(w=>t.insert(w));
assert.ok(t.has('gallery'));assert.ok(!t.has('galler'));assert.equal(t.size,4);
assert.deepEqual(t.withPrefix('gal').sort(),['gala','gallery']);
assert.deepEqual(t.withPrefix('xyz'),[]);});
