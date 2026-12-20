import test from 'node:test'; import assert from 'node:assert/strict';
import{raySphere}from'../src/core/raySphere.js';
test('raySphere',()=>{assert.equal(raySphere({x:0,y:0,z:0},{x:1,y:0,z:0},{x:5,y:0,z:0},1),4);assert.equal(raySphere({x:0,y:0,z:0},{x:0,y:1,z:0},{x:5,y:0,z:0},1),null);});
