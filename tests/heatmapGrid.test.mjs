import test from 'node:test';import assert from 'node:assert/strict';
import {createHeatmap} from '../src/core/heatmapGrid.js';
test('samples bucket by cell, hottest wins',()=>{
 const h=createHeatmap(2);h.sample(0.1,0.1);h.sample(1.9,1.9);h.sample(5,0);
 assert.equal(h.countAt(0,0),2);assert.equal(h.countAt(9,9),0);
 assert.deepEqual(h.hottest(),{cell:'0,0',count:2});assert.equal(h.cellCount,2);});
