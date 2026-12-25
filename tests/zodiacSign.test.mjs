import test from 'node:test'; import assert from 'node:assert/strict';
import {zodiac} from '../src/core/zodiacSign.js';
test('zodiacSign',()=>{assert.equal(zodiac(1,10),'Capricorn');assert.equal(zodiac(1,25),'Aquarius');assert.equal(zodiac(12,25),'Capricorn');assert.equal(zodiac(7,1),'Cancer');});
