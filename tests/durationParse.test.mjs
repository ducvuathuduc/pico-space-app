import test from 'node:test'; import assert from 'node:assert/strict';
import {parseDuration,formatDuration} from '../src/core/durationParse.js';
test('durationParse',()=>{assert.equal(parseDuration('1h30m'),5400);assert.equal(parseDuration('2d 3h'),183600);
assert.equal(parseDuration('45s'),45);assert.throws(()=>parseDuration('1x'),RangeError);
assert.equal(formatDuration(5400),'1h 30m');assert.equal(formatDuration(0),'0s');});
