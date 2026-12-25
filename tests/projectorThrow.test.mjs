import test from 'node:test'; import assert from 'node:assert/strict';
import {throwRatio,imageWidth,imageHeight16x9} from '../src/core/projectorThrow.js';
test('projectorThrow',()=>{assert.equal(throwRatio(3,1.5),2);assert.equal(imageWidth(4,2),2);assert.equal(imageHeight16x9(1.6),0.9);});
