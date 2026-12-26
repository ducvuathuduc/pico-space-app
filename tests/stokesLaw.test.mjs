import test from 'node:test'; import assert from 'node:assert/strict';
import {stokesDrag,terminalVelocity} from '../src/core/stokesLaw.js';
test('stokesLaw',()=>{assert.ok(Math.abs(stokesDrag(0.001,0.01,1)-0.00018849555921538757)<1e-15);assert.ok(terminalVelocity(0.001,2500,1000,0.001)>0);assert.equal(terminalVelocity(0.001,1000,1000,0.001),0);});
