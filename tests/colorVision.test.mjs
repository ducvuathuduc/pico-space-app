import test from 'node:test';import assert from 'node:assert/strict';
import {simulateDeuteranopia,distinguishable} from '../src/core/colorVision.js';
test('grey unchanged, red shifts toward green channel, blue stays distinct',()=>{
 assert.deepEqual(simulateDeuteranopia({r:128,g:128,b:128}),{r:128,g:128,b:128});
 const red=simulateDeuteranopia({r:255,g:0,b:0});
 assert.ok(red.g>150&&red.r<red.g+10);
 assert.equal(distinguishable({r:255,g:0,b:0},{r:0,g:0,b:255}),true);
 assert.equal(distinguishable({r:200,g:30,b:30},{r:210,g:40,b:25}),false);});
