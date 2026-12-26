import test from 'node:test'; import assert from 'node:assert/strict';
import {inclineParallelForce,inclineNormalForce,maxStaticFriction,slidesDown} from '../src/core/inclinePlane.js';
test('inclinePlane',()=>{assert.ok(Math.abs(inclineParallelForce(1,30)-4.903325)<1e-9);assert.ok(Math.abs(inclineNormalForce(1,0)-9.80665)<1e-12);assert.equal(maxStaticFriction(0.5,100),50);assert.equal(slidesDown(0.1,30),true);assert.equal(slidesDown(0.9,30),false);});
