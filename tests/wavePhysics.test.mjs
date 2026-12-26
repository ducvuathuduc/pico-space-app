import test from 'node:test'; import assert from 'node:assert/strict';
import {waveSpeed,wavelength,frequency,period,angularFrequency} from '../src/core/wavePhysics.js';
test('wavePhysics',()=>{assert.equal(waveSpeed(440,0.78),343.2);assert.equal(wavelength(343,343),1);assert.equal(frequency(343,0.5),686);assert.equal(period(50),0.02);assert.ok(Math.abs(angularFrequency(1)-2*Math.PI)<1e-12);});
