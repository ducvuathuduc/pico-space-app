import test from 'node:test'; import assert from 'node:assert/strict';
import {sphereVolume,sphereSurface,cylinderVolume,coneVolume,boxVolume} from '../src/core/solidGeometry.js';
test('solidGeometry',()=>{assert.ok(Math.abs(sphereVolume(3)-36*Math.PI)<1e-9);assert.ok(Math.abs(sphereSurface(1)-4*Math.PI)<1e-12);assert.ok(Math.abs(cylinderVolume(2,5)-20*Math.PI)<1e-9);assert.ok(Math.abs(coneVolume(3,4)-12*Math.PI)<1e-9);assert.equal(boxVolume(2,3,4),24);});
