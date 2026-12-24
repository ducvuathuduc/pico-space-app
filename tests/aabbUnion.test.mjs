import test from 'node:test'; import assert from 'node:assert/strict';
import {aabbUnion,aabbIntersection,aabbVolume,aabbContains} from '../src/core/aabbUnion.js';
test('aabbUnion',()=>{const a={min:{x:0,y:0,z:0},max:{x:2,y:2,z:2}},b={min:{x:1,y:1,z:1},max:{x:3,y:3,z:3}};
assert.equal(aabbVolume(aabbUnion(a,b)),27);
assert.equal(aabbVolume(aabbIntersection(a,b)),1);
assert.equal(aabbIntersection(a,{min:{x:5,y:5,z:5},max:{x:6,y:6,z:6}}),null);
assert.ok(aabbContains(a,{x:1,y:1,z:1}));assert.ok(!aabbContains(a,{x:3,y:1,z:1}));});
