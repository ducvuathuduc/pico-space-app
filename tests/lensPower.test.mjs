import test from 'node:test'; import assert from 'node:assert/strict';
import {dioptres,focalFromDioptres,combinedPower,magnificationPower} from '../src/core/lensPower.js';
test('lensPower',()=>{assert.equal(dioptres(0.5),2);assert.equal(focalFromDioptres(2),0.5);assert.equal(combinedPower([2,-0.5,1]),2.5);assert.equal(magnificationPower(0.25),2);});
