import test from 'node:test'; import assert from 'node:assert/strict';
import {reynolds,flowRegime,kinematicViscosity} from '../src/core/reynoldsNumber.js';
test('reynoldsNumber',()=>{assert.equal(reynolds(1000,1,0.1,0.001),100000);assert.equal(flowRegime(1000),'laminar');assert.equal(flowRegime(3000),'transitional');assert.equal(flowRegime(100000),'turbulent');assert.equal(kinematicViscosity(0.001,1000),1e-6);});
