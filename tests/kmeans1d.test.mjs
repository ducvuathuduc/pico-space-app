import test from 'node:test'; import assert from 'node:assert/strict';
import {kmeans1d,clusterSizes} from '../src/core/kmeans1d.js';
test('kmeans1d',()=>{const r=kmeans1d([1,2,3,50,51,52],2);
assert.deepEqual([...r.centroids].sort((a,b)=>a-b),[2,51]);
assert.deepEqual(clusterSizes(r.assignments,2),[3,3]);
assert.equal(kmeans1d([5,5,5],1).centroids[0],5);});
