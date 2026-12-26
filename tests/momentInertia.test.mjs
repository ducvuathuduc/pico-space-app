import test from 'node:test'; import assert from 'node:assert/strict';
import {rodInertia,diskInertia,sphereInertia,hoopInertia,rotationalEnergy} from '../src/core/momentInertia.js';
test('momentInertia',()=>{assert.equal(rodInertia(3,2),1);assert.equal(diskInertia(2,1),1);assert.ok(Math.abs(sphereInertia(5,1)-2)<1e-12);assert.equal(hoopInertia(2,2),8);assert.equal(rotationalEnergy(2,3),9);});
