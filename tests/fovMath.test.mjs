import test from 'node:test';import assert from 'node:assert/strict';
import {horizontalFov,clampFov} from '../src/core/fovMath.js';
test('wider aspect widens horizontal fov, clamp bounds',()=>{
 assert.equal(horizontalFov(90,1),90);
 assert.ok(horizontalFov(75,16/9)>100);
 assert.equal(clampFov(30),50);assert.equal(clampFov(200),110);
 assert.equal(clampFov(80),80);assert.equal(clampFov(NaN),75);});
