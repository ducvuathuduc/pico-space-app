import test from 'node:test'; import assert from 'node:assert/strict';
import {hypotenuse,legLength,isRightTriangle} from '../src/core/pythagorean.js';
test('pythagorean',()=>{assert.equal(hypotenuse(3,4),5);assert.equal(legLength(5,3),4);assert.equal(isRightTriangle(5,3,4),true);assert.equal(isRightTriangle(2,3,4),false);});
