import test from 'node:test'; import assert from 'node:assert/strict';
import {aSeries,a4AreaM2} from '../src/core/paperSize.js';
test('paperSize',()=>{assert.deepEqual(aSeries(0),{widthMm:841,heightMm:1189});assert.deepEqual(aSeries(4),{widthMm:210,heightMm:297});assert.ok(Math.abs(a4AreaM2()-0.06237)<1e-9);});
