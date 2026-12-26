import test from 'node:test'; import assert from 'node:assert/strict';
import {moles,molarity,massForMoles,dilutedConcentration,volumeForDilution} from '../src/core/molarity.js';
test('molarity',()=>{assert.equal(moles(58.44,58.44),1);assert.equal(molarity(2,0.5),4);assert.equal(massForMoles(2,18),36);assert.equal(dilutedConcentration(10,1,5),2);assert.equal(volumeForDilution(10,1,2),5);});
