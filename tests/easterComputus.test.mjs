import test from 'node:test'; import assert from 'node:assert/strict';
import { easterSunday, goodFriday } from '../src/core/easterComputus.js';
test('easterComputus', () => {
assert.deepEqual(easterSunday(2024),{year:2024,month:3,day:31});
assert.deepEqual(easterSunday(2025),{year:2025,month:4,day:20});
assert.deepEqual(easterSunday(2026),{year:2026,month:4,day:5});
assert.deepEqual(goodFriday(2024),{year:2024,month:3,day:29});
assert.throws(()=>easterSunday(1500),RangeError);
});
