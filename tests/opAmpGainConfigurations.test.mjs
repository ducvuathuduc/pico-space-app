import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { invertingGain, nonInvertingGain, gainDb, clampedOutputVoltage } from '../src/core/opAmpGainConfigurations.js';
test('opAmpGainConfigurations', () => {
approx(invertingGain(100e3,10e3),-10,1e-9);
approx(nonInvertingGain(100e3,10e3),11,1e-9);
approx(gainDb(11),20.82785,1e-4);
approx(clampedOutputVoltage(-15,12),-12,1e-9);
});
