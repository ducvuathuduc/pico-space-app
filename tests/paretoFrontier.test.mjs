import test from 'node:test'; import assert from 'node:assert/strict';
import {dominates,paretoFrontier,isOnFrontier} from '../src/core/paretoFrontier.js';
test('paretoFrontier',()=>{assert.ok(dominates([2,2],[1,2]));assert.ok(!dominates([2,1],[1,2]));assert.ok(!dominates([1,1],[1,1]));
const pts=[[1,5],[3,3],[5,1],[2,2]];
assert.deepEqual(paretoFrontier(pts),[[1,5],[3,3],[5,1]]);
assert.ok(!isOnFrontier([2,2],pts));});
