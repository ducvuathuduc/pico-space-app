import test from 'node:test'; import assert from 'node:assert/strict';
import {centripetalAccel,centripetalForce,angularSpeed,tangentialSpeed} from '../src/core/circularMotion.js';
test('circularMotion',()=>{assert.equal(centripetalAccel(10,5),20);assert.equal(centripetalForce(2,10,5),40);assert.ok(Math.abs(angularSpeed(60)-2*Math.PI)<1e-12);assert.equal(tangentialSpeed(2,3),6);});
