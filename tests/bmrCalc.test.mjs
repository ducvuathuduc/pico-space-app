import test from 'node:test'; import assert from 'node:assert/strict';
import {bmr,tdee,ACTIVITY} from '../src/core/bmrCalc.js';
test('bmrCalc',()=>{assert.equal(bmr({sex:'male',kg:70,cm:175,age:30}),1648.75);assert.equal(bmr({sex:'female',kg:60,cm:165,age:30}),1320.25);assert.equal(tdee(2000,ACTIVITY.moderate),3100);});
