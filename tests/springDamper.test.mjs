import test from 'node:test';import assert from 'node:assert/strict';
import {createSpring} from '../src/core/springDamper.js';
test('spring converges to target without exploding',()=>{
 const s=createSpring({});for(let i=0;i<600;i++)s.step(10,1/60);
 assert.ok(Math.abs(s.value-10)<0.01);assert.ok(Math.abs(s.velocity)<0.05);
 s.snap(3);assert.equal(s.value,3);assert.equal(s.step(9,0),3);});
