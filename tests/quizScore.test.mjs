import test from 'node:test'; import assert from 'node:assert/strict';
import{quizScore}from'../src/core/quizScore.js';
test('quizScore',()=>{assert.equal(quizScore(8,10,3),86);assert.equal(quizScore(0,0),0);});
