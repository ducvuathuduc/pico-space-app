import test from 'node:test'; import assert from 'node:assert/strict';
import {wpm,accuracy,adjustedWpm} from '../src/core/typingSpeed.js';
test('typingSpeed',()=>{assert.equal(wpm(250,60),50);assert.equal(accuracy(90,100),90);assert.equal(adjustedWpm(250,60,90,100),45);});
