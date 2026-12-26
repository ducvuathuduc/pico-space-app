import test from 'node:test'; import assert from 'node:assert/strict';
import {momentum,impulse,inelasticVelocity,velocityFromMomentum} from '../src/core/momentumCalc.js';
test('momentumCalc',()=>{assert.equal(momentum(2,3),6);assert.equal(impulse(10,0.5),5);assert.equal(inelasticVelocity(1,4,1,0),2);assert.equal(inelasticVelocity(2,3,1,-3),1);assert.equal(velocityFromMomentum(6,2),3);});
