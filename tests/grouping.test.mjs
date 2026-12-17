import test from 'node:test'; import assert from 'node:assert/strict';
import {groupByGeometry,groupByTrait,materialTrait} from '../src/core/grouping.js';
const ex=[{id:'a',geometry:'torus',material:{metalness:.9,roughness:.5,flatShading:false}},
{id:'b',geometry:'cone',material:{metalness:0,roughness:.1,flatShading:false}},
{id:'c',geometry:'torus',material:{metalness:0,roughness:.9,flatShading:true}}];
test('groups by geometry and dominant trait',()=>{
  assert.deepEqual(groupByGeometry(ex).map(g=>[g.geometry,g.items.length]),
    [['cone',1],['torus',2]]);
  assert.equal(materialTrait(ex[0]),'metallic');
  assert.equal(materialTrait(ex[1]),'glossy');
  assert.equal(materialTrait(ex[2]),'faceted');
  assert.equal(groupByTrait(ex).length,3);});
