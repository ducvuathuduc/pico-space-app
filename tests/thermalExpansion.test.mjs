import test from 'node:test'; import assert from 'node:assert/strict';
import {linearExpansion,expandedLength,volumetricExpansion} from '../src/core/thermalExpansion.js';
test('thermalExpansion',()=>{assert.ok(Math.abs(linearExpansion(10,12e-6,50)-0.006)<1e-12);assert.ok(Math.abs(expandedLength(10,12e-6,50)-10.006)<1e-12);assert.ok(Math.abs(volumetricExpansion(2,0.001,10)-0.02)<1e-12);});
