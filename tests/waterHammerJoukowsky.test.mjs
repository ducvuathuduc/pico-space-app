import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { joukowskySurge, pipeWaveSpeed } from '../src/core/waterHammerJoukowsky.js';
test('waterHammerJoukowsky', () => {
approx(joukowskySurge(1000,1200,1),1200000,1e-9);
approx(pipeWaveSpeed(1480,2.2e9,200e9,0.5,0.01),1188.7646067756984,1e-9);
});
