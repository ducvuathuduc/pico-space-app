import test from 'node:test'; import assert from 'node:assert/strict';
import {projectilePosition,projectileRange,projectileApex,projectileFlightTime} from '../src/core/projectileArc.js';
test('projectileArc',()=>{assert.ok(Math.abs(projectileRange(10,Math.PI/4)-100/9.81)<1e-9);
assert.ok(Math.abs(projectileApex(10,Math.PI/2)-100/19.62)<1e-9);
assert.ok(Math.abs(projectileFlightTime(9.81,Math.PI/2)-2)<1e-12);
assert.equal(projectilePosition(10,0,1).x,10);});
