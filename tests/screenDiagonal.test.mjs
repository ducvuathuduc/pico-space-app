import test from 'node:test'; import assert from 'node:assert/strict';
import {diagonalInches,ppi} from '../src/core/screenDiagonal.js';
test('screenDiagonal',()=>{assert.equal(diagonalInches(3,4),5);assert.ok(Math.abs(ppi(1920,1080,24)-91.8)<0.1);});
