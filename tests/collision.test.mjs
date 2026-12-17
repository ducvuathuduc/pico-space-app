import test from 'node:test'; import assert from 'node:assert/strict';
import {circlesOverlap,resolveCollision,resolveAll} from '../src/core/collision.js';
test('push-out moves rig to obstacle edge, centre case is stable',()=>{
  assert.ok(circlesOverlap({x:0,z:0},.3,{x:.5,z:0},.45));
  const r=resolveCollision({x:.5,z:0},.3,{x:0,z:0},.45);
  assert.ok(r.collided); assert.ok(Math.abs(r.x-.75)<1e-9);
  assert.equal(resolveCollision({x:0,z:0},.3,{x:0,z:0},.45).x,.75);
  assert.equal(resolveAll({x:5,z:5},.3,[{x:0,z:0}]).collided,false);});
