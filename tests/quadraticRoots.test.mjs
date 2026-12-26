import test from 'node:test'; import assert from 'node:assert/strict';
import {discriminant,quadraticRoots,vertexX} from '../src/core/quadraticRoots.js';
test('quadraticRoots',()=>{assert.equal(discriminant(1,-3,2),1);assert.deepEqual(quadraticRoots(1,-3,2),[1,2]);assert.deepEqual(quadraticRoots(1,2,1),[-1]);assert.deepEqual(quadraticRoots(1,0,1),[]);assert.equal(vertexX(1,-4),2);});
