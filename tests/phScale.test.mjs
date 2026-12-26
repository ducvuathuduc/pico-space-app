import test from 'node:test'; import assert from 'node:assert/strict';
import {phFromH,hFromPh,phCategory,phDifferenceFactor} from '../src/core/phScale.js';
test('phScale',()=>{assert.equal(phFromH(1e-7),7);assert.ok(Math.abs(hFromPh(3)-0.001)<1e-15);assert.equal(phCategory(3),'acidic');assert.equal(phCategory(7),'neutral');assert.equal(phCategory(9),'alkaline');assert.equal(phDifferenceFactor(3,5),100);});
