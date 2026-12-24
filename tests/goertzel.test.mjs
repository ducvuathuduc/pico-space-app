import test from 'node:test'; import assert from 'node:assert/strict';
import {goertzelMagnitude,detectTone} from '../src/core/goertzel.js';
test('goertzel',()=>{const rate=8000,n=800;
const tone=Array.from({length:n},(_,i)=>Math.sin(2*Math.PI*1000*i/rate));
const other=Array.from({length:n},(_,i)=>Math.sin(2*Math.PI*300*i/rate));
assert.ok(goertzelMagnitude(tone,1000,rate)>goertzelMagnitude(other,1000,rate)*10);
assert.ok(detectTone(tone,1000,rate,100));assert.ok(!detectTone(other,1000,rate,100));});
