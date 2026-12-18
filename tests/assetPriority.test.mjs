import test from 'node:test';import assert from 'node:assert/strict';
import {sortByLoadPriority,totalSizeKb} from '../src/core/assetPriority.js';
test('near and small load first, input untouched',()=>{
 const assets=[{id:'far',distance:20,sizeKb:10},{id:'nearBig',distance:2,sizeKb:900},
               {id:'nearSmall',distance:2.4,sizeKb:50}];
 assert.deepEqual(sortByLoadPriority(assets).map(a=>a.id),['nearSmall','nearBig','far']);
 assert.equal(assets[0].id,'far');assert.equal(totalSizeKb(assets),960);});
