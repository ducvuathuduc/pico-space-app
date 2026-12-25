import test from 'node:test'; import assert from 'node:assert/strict';
import {CYCLE_MIN,bedtimes,sleepMinutes} from '../src/core/sleepCycles.js';
test('sleepCycles',()=>{assert.deepEqual(bedtimes(420),[1320,1410,60]);assert.equal(sleepMinutes(5),450);});
