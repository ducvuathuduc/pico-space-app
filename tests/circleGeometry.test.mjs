import test from 'node:test'; import assert from 'node:assert/strict';
import {circumference,circleArea,sectorArea,arcLength,chordLength} from '../src/core/circleGeometry.js';
test('circleGeometry',()=>{assert.ok(Math.abs(circumference(1)-2*Math.PI)<1e-12);assert.ok(Math.abs(circleArea(2)-4*Math.PI)<1e-12);assert.ok(Math.abs(sectorArea(2,90)-Math.PI)<1e-12);assert.ok(Math.abs(arcLength(1,180)-Math.PI)<1e-12);assert.ok(Math.abs(chordLength(1,180)-2)<1e-12);});
