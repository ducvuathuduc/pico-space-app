import test from 'node:test'; import assert from 'node:assert/strict';
import {toRoman,fromRoman} from '../src/core/romanNumerals.js';
test('romanNumerals',()=>{assert.equal(toRoman(1994),'MCMXCIV');assert.equal(toRoman(2026),'MMXXVI');assert.equal(toRoman(4),'IV');
assert.equal(fromRoman('MCMXCIV'),1994);assert.equal(fromRoman('MMXXVI'),2026);
assert.throws(()=>toRoman(0),RangeError);assert.throws(()=>fromRoman('IIII'),RangeError);});
