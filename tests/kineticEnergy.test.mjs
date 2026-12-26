import test from 'node:test'; import assert from 'node:assert/strict';
import {kineticEnergy,potentialEnergy,workDone,powerWatts,speedFromKinetic} from '../src/core/kineticEnergy.js';
test('kineticEnergy',()=>{assert.equal(kineticEnergy(2,3),9);assert.ok(Math.abs(potentialEnergy(1,10)-98.0665)<1e-9);assert.equal(workDone(10,5),50);assert.equal(powerWatts(100,4),25);assert.equal(speedFromKinetic(9,2),3);});
