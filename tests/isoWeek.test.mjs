import test from 'node:test'; import assert from 'node:assert/strict';
import {isoWeek} from '../src/core/isoWeek.js';
test('isoWeek',()=>{assert.equal(isoWeek(new Date(Date.UTC(2026,0,1))),1);assert.equal(isoWeek(new Date(Date.UTC(2026,11,25))),52);});
