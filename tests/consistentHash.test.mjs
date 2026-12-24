import test from 'node:test'; import assert from 'node:assert/strict';
import {ConsistentHash} from '../src/core/consistentHash.js';
test('consistentHash',()=>{const ring=new ConsistentHash(['node-a','node-b','node-c'],50);
const first=ring.getNode('exhibit-42');assert.ok(['node-a','node-b','node-c'].includes(first));
assert.equal(ring.getNode('exhibit-42'),first);
ring.removeNode(first);assert.notEqual(ring.getNode('exhibit-42'),first);
assert.equal(new ConsistentHash().getNode('x'),null);});
