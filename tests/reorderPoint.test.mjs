import test from 'node:test'; import assert from 'node:assert/strict';
import {economicOrderQuantity,reorderPoint,safetyStock} from '../src/core/reorderPoint.js';
test('reorderPoint',()=>{assert.equal(economicOrderQuantity(1000,50,10),100);
assert.equal(reorderPoint(20,5,10),110);assert.equal(safetyStock(2,3,4),12);});
