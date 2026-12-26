import test from 'node:test'; import assert from 'node:assert/strict';
import {splitByRatio,simplifyRatio,ratioShare} from '../src/core/ratioSplit.js';
test('ratioSplit',()=>{assert.deepEqual(splitByRatio(100,[1,3]),[25,75]);assert.deepEqual(simplifyRatio([6,9,15]),[2,3,5]);assert.equal(ratioShare(100,1,[1,3]),75);});
