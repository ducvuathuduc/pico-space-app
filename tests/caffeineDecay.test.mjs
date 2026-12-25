import test from 'node:test'; import assert from 'node:assert/strict';
import {caffeineRemaining,hoursToBelow} from '../src/core/caffeineDecay.js';
test('caffeineDecay',()=>{assert.equal(caffeineRemaining(200,5),100);assert.equal(caffeineRemaining(200,10),50);assert.equal(hoursToBelow(200,50),10);});
