import test from 'node:test'; import assert from 'node:assert/strict';
import {gratingAngleDeg,maxOrder,grooveSpacing} from '../src/core/diffractionGrating.js';
test('diffractionGrating',()=>{assert.ok(Math.abs(grooveSpacing(1000)-1e-6)<1e-15);assert.ok(Math.abs(gratingAngleDeg(500e-9,1e-6)-30)<1e-9);assert.equal(maxOrder(500e-9,1e-6),2);});
