import test from 'node:test'; import assert from 'node:assert/strict';
import {rgbToCmyk,cmykToRgb,inkCoverage} from '../src/core/cmykColor.js';
test('cmykColor',()=>{assert.deepEqual(rgbToCmyk(255,0,0),{c:0,m:1,y:1,k:0});
assert.deepEqual(rgbToCmyk(0,0,0),{c:0,m:0,y:0,k:1});
assert.deepEqual(cmykToRgb(0,1,1,0),{r:255,g:0,b:0});
assert.equal(inkCoverage(0.1,0.2,0.3,0.4),1);});
