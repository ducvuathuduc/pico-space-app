import test from 'node:test'; import assert from 'node:assert/strict';
import {springForce,elasticEnergy,springPeriod,springFrequency} from '../src/core/springForce.js';
test('springForce',()=>{assert.equal(springForce(200,0.1),20);assert.equal(elasticEnergy(200,0.1),1);assert.ok(Math.abs(springPeriod(1,4*Math.PI*Math.PI)-1)<1e-12);assert.ok(Math.abs(springFrequency(1,4*Math.PI*Math.PI)-1)<1e-12);});
