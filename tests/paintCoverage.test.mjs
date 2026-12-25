import test from 'node:test'; import assert from 'node:assert/strict';
import {litresNeeded,cansNeeded} from '../src/core/paintCoverage.js';
test('paintCoverage',()=>{assert.equal(litresNeeded(50,10,2),10);assert.equal(cansNeeded(10,4),3);assert.equal(litresNeeded(30,10,1),3);});
