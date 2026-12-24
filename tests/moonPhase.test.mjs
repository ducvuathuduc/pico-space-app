import test from 'node:test'; import assert from 'node:assert/strict';
import {moonAgeDays,moonIllumination,moonPhaseName} from '../src/core/moonPhase.js';
test('moonPhase',()=>{const newMoon=new Date(Date.UTC(2000,0,6,18,14));
assert.ok(moonAgeDays(newMoon)<0.01);assert.ok(moonIllumination(newMoon)<0.01);
assert.equal(moonPhaseName(newMoon),'New Moon');
const full=new Date(newMoon.getTime()+14.77*86400000);
assert.ok(moonIllumination(full)>0.99);assert.equal(moonPhaseName(full),'Full Moon');});
