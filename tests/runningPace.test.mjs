import test from 'node:test'; import assert from 'node:assert/strict';
import {paceSecPerKm,projectedFinish,formatPace} from '../src/core/runningPace.js';
test('runningPace',()=>{assert.equal(paceSecPerKm(1500,5),300);assert.equal(formatPace(300),'5:00/km');assert.equal(projectedFinish(1500,5,10),3000);});
