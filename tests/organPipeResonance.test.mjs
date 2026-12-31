import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { openPipeFrequencyHz, closedPipeFrequencyHz, openPipeLengthM } from '../src/core/organPipeResonance.js';
test('organPipeResonance', () => {
approx(openPipeFrequencyHz(1,0.5),343,1e-12);
approx(closedPipeFrequencyHz(1,0.5),171.5,1e-12);
approx(closedPipeFrequencyHz(2,0.5),514.5,1e-12);
approx(openPipeLengthM(343),0.5,1e-12);
});
