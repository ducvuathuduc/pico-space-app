import test from 'node:test'; import assert from 'node:assert/strict';
import{streakContinues}from'../src/core/streakDays.js';
test('streakDays',()=>{assert.equal(streakContinues(10,11),true);assert.equal(streakContinues(10,13),false);});
