import test from 'node:test'; import assert from 'node:assert/strict';
import {imageDistance,lensMagnification,objectDistance} from '../src/core/thinLens.js';
test('thinLens',()=>{assert.ok(Math.abs(imageDistance(0.1,0.2)-0.2)<1e-12);assert.ok(Math.abs(lensMagnification(0.2,0.2)+1)<1e-12);assert.ok(Math.abs(objectDistance(0.1,0.2)-0.2)<1e-12);assert.ok(imageDistance(0.1,1)>0.1&&imageDistance(0.1,1)<0.12);});
