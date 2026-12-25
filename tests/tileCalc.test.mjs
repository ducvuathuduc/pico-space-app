import test from 'node:test'; import assert from 'node:assert/strict';
import {tilesNeeded,boxesNeeded} from '../src/core/tileCalc.js';
test('tileCalc',()=>{assert.equal(tilesNeeded(10,50,50,0),40);assert.equal(tilesNeeded(10,50,50,10),44);assert.equal(boxesNeeded(44,4),11);});
