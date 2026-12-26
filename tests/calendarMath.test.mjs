import test from 'node:test'; import assert from 'node:assert/strict';
import {isLeapYear,daysInMonth,daysInYear,dayOfYear} from '../src/core/calendarMath.js';
test('calendarMath',()=>{assert.equal(isLeapYear(2024),true);assert.equal(isLeapYear(2026),false);assert.equal(isLeapYear(2000),true);assert.equal(isLeapYear(1900),false);assert.equal(daysInMonth(2024,2),29);assert.equal(daysInYear(2026),365);assert.equal(dayOfYear(2026,12,26),360);assert.equal(dayOfYear(2026,1,1),1);});
