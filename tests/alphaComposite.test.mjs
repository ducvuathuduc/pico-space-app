import test from 'node:test'; import assert from 'node:assert/strict';
import {compositeOver,premultiply} from '../src/core/alphaComposite.js';
test('alphaComposite',()=>{assert.deepEqual(compositeOver({r:1,g:0,b:0,a:1},{r:0,g:0,b:1,a:1}),{r:1,g:0,b:0,a:1});
const half=compositeOver({r:1,g:1,b:1,a:0.5},{r:0,g:0,b:0,a:1});
assert.deepEqual(half,{r:0.5,g:0.5,b:0.5,a:1});
assert.deepEqual(premultiply({r:1,g:0.5,b:0,a:0.5}),{r:0.5,g:0.25,b:0,a:0.5});});
