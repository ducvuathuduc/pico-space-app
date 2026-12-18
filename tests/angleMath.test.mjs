import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeDeg,shortestDiffDeg,lerpAngleDeg} from '../src/core/angleMath.js';
test('wrap, shortest arc, interpolation across zero',()=>{
 assert.equal(normalizeDeg(-90),270);assert.equal(normalizeDeg(720),0);
 assert.equal(shortestDiffDeg(350,10),20);assert.equal(shortestDiffDeg(10,350),-20);
 assert.equal(lerpAngleDeg(350,10,0.5),0);assert.equal(lerpAngleDeg(0,90,0.5),45);});
