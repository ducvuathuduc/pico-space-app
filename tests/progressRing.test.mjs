import test from 'node:test';import assert from 'node:assert/strict';
import {ringGeometry} from '../src/core/progressRing.js';
test('ring dash at 0, half, full, clamped',()=>{
 assert.equal(ringGeometry(0).dashOffset,ringGeometry(0).circumference);
 assert.equal(ringGeometry(1).dashOffset,0);assert.equal(ringGeometry(0.5).percent,50);
 assert.ok(Math.abs(ringGeometry(0.5).dashOffset-ringGeometry(0.5).circumference/2)<0.01);
 assert.equal(ringGeometry(2).percent,100);assert.equal(ringGeometry(NaN).percent,0);});
