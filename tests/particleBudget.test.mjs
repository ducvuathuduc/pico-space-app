import test from 'node:test';import assert from 'node:assert/strict';
import {particleCount,particleCountForFps} from '../src/core/particleBudget.js';
test('tiers, disabled, fps scaling',()=>{
 assert.equal(particleCount('high'),1200);assert.equal(particleCount('low'),0);
 assert.equal(particleCount('bogus'),400);assert.equal(particleCount('ultra',{enabled:false}),0);
 assert.equal(particleCountForFps(90),1200);assert.equal(particleCountForFps(60),600);
 assert.equal(particleCountForFps(20),0);});
