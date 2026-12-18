import test from 'node:test';import assert from 'node:assert/strict';
import {stepFontScale,fontScaleLabel,FONT_STEPS} from '../src/core/fontScaleSteps.js';
test('steps up/down and clamps',()=>{
 assert.equal(stepFontScale(1,1),1.15);assert.equal(stepFontScale(1,-1),0.85);
 assert.equal(stepFontScale(1.5,1),1.5);assert.equal(stepFontScale(0.85,-1),0.85);
 assert.equal(stepFontScale(1.12,1),1.3);assert.equal(fontScaleLabel(1.15),'115%');
 assert.equal(FONT_STEPS.length,5);});
