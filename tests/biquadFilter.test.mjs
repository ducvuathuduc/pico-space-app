import test from 'node:test'; import assert from 'node:assert/strict';
import {lowpassCoeffs,highpassCoeffs,dcGain,applyBiquad} from '../src/core/biquadFilter.js';
test('biquadFilter',()=>{const lp=lowpassCoeffs(1000,48000);assert.ok(Math.abs(dcGain(lp)-1)<1e-9);
const hp=highpassCoeffs(1000,48000);assert.ok(Math.abs(dcGain(hp))<1e-9);
const out=applyBiquad(lp,new Array(2000).fill(1));
assert.ok(Math.abs(out[out.length-1]-1)<0.01);});
