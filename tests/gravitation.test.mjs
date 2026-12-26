import test from 'node:test'; import assert from 'node:assert/strict';
import {gravitationalForce,escapeVelocity,orbitalPeriod,surfaceGravity} from '../src/core/gravitation.js';
test('gravitation',()=>{const earthM=5.972e24,earthR=6.371e6;assert.ok(Math.abs(surfaceGravity(earthM,earthR)-9.82)<0.05);assert.ok(Math.abs(escapeVelocity(earthM,earthR)-11186)<50);assert.ok(gravitationalForce(1,1,1)===6.674e-11);assert.ok(orbitalPeriod(earthM,earthR)>5000&&orbitalPeriod(earthM,earthR)<5600);});
