import test from 'node:test'; import assert from 'node:assert/strict';
import {occupantLoad,requiredExitWidthMm,exitCapacity,evacuationTimeSeconds} from '../src/core/egressCapacity.js';
test('egressCapacity',()=>{assert.equal(occupantLoad(100,2),50);
assert.equal(requiredExitWidthMm(200),1000);assert.equal(exitCapacity(1000),200);
assert.ok(Math.abs(evacuationTimeSeconds(130,1)-100)<1e-9);});
