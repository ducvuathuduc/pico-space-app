import test from 'node:test'; import assert from 'node:assert/strict';
import {addVat,removeVat,vatPart} from '../src/core/vatCalc.js';
test('vatCalc',()=>{assert.equal(addVat(100,10),110);assert.equal(removeVat(110,10),100);assert.equal(Math.round(vatPart(110,10)),10);});
