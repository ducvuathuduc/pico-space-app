import test from 'node:test'; import assert from 'node:assert/strict';
import {hslToRgb,rgbToHsl} from '../src/core/hslColor.js';
test('hslColor',()=>{assert.deepEqual(hslToRgb(0,1,0.5),{r:1,g:0,b:0});
assert.deepEqual(hslToRgb(120,1,0.5),{r:0,g:1,b:0});
assert.deepEqual(rgbToHsl(1,0,0),{h:0,s:1,l:0.5});});
