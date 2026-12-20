import test from 'node:test'; import assert from 'node:assert/strict';
import{badgeFraction}from'../src/core/badgeProgress.js';
test('badgeProgress',()=>{assert.equal(badgeFraction(3,4),0.75);assert.equal(badgeFraction(9,4),1);});
