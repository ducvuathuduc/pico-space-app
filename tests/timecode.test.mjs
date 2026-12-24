import test from 'node:test'; import assert from 'node:assert/strict';
import {formatTimecode,parseTimecode} from '../src/core/timecode.js';
test('timecode',()=>{assert.equal(formatTimecode(3661.5,25),'01:01:01:13');assert.equal(formatTimecode(0),'00:00:00:00');
assert.ok(Math.abs(parseTimecode('01:01:01:12',25)-3661.48)<1e-9);
assert.throws(()=>parseTimecode('00:00:00:25',25),RangeError);});
