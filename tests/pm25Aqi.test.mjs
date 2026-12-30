import test from 'node:test'; import assert from 'node:assert/strict';
import { pm25Aqi, aqiCategoryUs } from '../src/core/pm25Aqi.js';
test('pm25Aqi', () => {
assert.equal(pm25Aqi(0),0);
assert.equal(pm25Aqi(12),50);
assert.equal(pm25Aqi(35.4),100);
assert.equal(pm25Aqi(55.4),150);
assert.equal(aqiCategoryUs(pm25Aqi(35.4)),'moderate');
assert.throws(()=>pm25Aqi(-1),RangeError);
});
