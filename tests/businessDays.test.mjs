import test from 'node:test'; import assert from 'node:assert/strict';
import {businessDaysBetween,isWeekend} from '../src/core/businessDays.js';
test('businessDays',()=>{assert.equal(businessDaysBetween(new Date(Date.UTC(2026,11,25)),new Date(Date.UTC(2026,11,28))),1);assert.equal(isWeekend(new Date(Date.UTC(2026,11,26))),true);});
