import test from 'node:test'; import assert from 'node:assert/strict';
import {markupPrice,marginPrice,marginOf} from '../src/core/marginMarkup.js';
test('marginMarkup',()=>{assert.equal(markupPrice(80,25),100);assert.equal(marginPrice(80,20),100);assert.equal(marginOf(100,80),20);});
