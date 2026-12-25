import test from 'node:test'; import assert from 'node:assert/strict';
import {roi,annualisedRoi} from '../src/core/roiCalc.js';
test('roiCalc',()=>{assert.equal(roi(150,100),50);assert.equal(roi(80,100),-20);assert.ok(Math.abs(annualisedRoi(121,100,2)-10)<1e-9);});
