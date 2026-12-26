import test from 'node:test'; import assert from 'node:assert/strict';
import {buoyantForce,submergedFraction,displacedMass} from '../src/core/buoyancy.js';
test('buoyancy',()=>{assert.ok(Math.abs(buoyantForce(1000,1)-9806.65)<1e-9);assert.equal(submergedFraction(500,1000),0.5);assert.equal(submergedFraction(2000,1000),1);assert.equal(displacedMass(1000,0.5),500);});
