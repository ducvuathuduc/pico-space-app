import test from 'node:test'; import assert from 'node:assert/strict';
import {beaufort,BEAUFORT_NAMES} from '../src/core/beaufortScale.js';
test('beaufortScale',()=>{assert.equal(beaufort(0),0);assert.equal(beaufort(25),4);assert.equal(beaufort(120),12);assert.equal(BEAUFORT_NAMES[beaufort(25)],'Moderate breeze');});
